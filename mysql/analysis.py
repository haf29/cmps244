"""
Generate specialty visualizations from the econ_mgmt database using Pandas.

Environment variables (same defaults as mysql.py):
    MYSQL_HOST (default: localhost)
    MYSQL_PORT (default: 3306)
    MYSQL_USER (default: root)
    MYSQL_PASSWORD (default: "")
    MYSQL_DATABASE (default: econ_mgmt)

Usage:
    python analysis.py

Outputs PNG files under ./figures for the five recommended visuals.
"""

from __future__ import annotations

from contextlib import closing
import os
from pathlib import Path
from typing import Callable, Dict, Tuple
import sys

# Prevent local mysql.py from shadowing the connector library.
_SCRIPT_DIR = Path(__file__).resolve().parent
_REMOVED_PATH = False
if str(_SCRIPT_DIR) in sys.path:
    sys.path.remove(str(_SCRIPT_DIR))
    _REMOVED_PATH = True

import mysql.connector  # type: ignore

if _REMOVED_PATH:
    sys.path.insert(0, str(_SCRIPT_DIR))

import pandas as pd  # type: ignore
import matplotlib.pyplot as plt  # type: ignore
import seaborn as sns  # type: ignore
from matplotlib.ticker import FuncFormatter  # type: ignore

try:
    import squarify  # type: ignore
except ImportError:  # pragma: no cover - optional dependency
    squarify = None


FIG_DIR = Path(__file__).with_name("figures")
FIG_DIR.mkdir(exist_ok=True)


def get_conn_params() -> Dict[str, object]:
    return {
        "host": os.environ.get("MYSQL_HOST", "localhost"),
        "port": int(os.environ.get("MYSQL_PORT", "3306")),
        "user": os.environ.get("MYSQL_USER", "root"),
        "password": os.environ.get("MYSQL_PASSWORD", ""),
        "use_pure": True,
        "charset": "utf8mb4",
        "collation": "utf8mb4_unicode_ci",
        "database": os.environ.get("MYSQL_DATABASE", "econ_mgmt"),
    }


def run_query(conn: mysql.connector.MySQLConnection, sql: str) -> pd.DataFrame:
    df = pd.read_sql(sql, conn)
    return df


LABOR_STRESS_QUERY = """
WITH national_avg AS (
    SELECT AVG(UnemploymentRate) AS AvgUnemployment
    FROM ECONOMICINDICATOR
    WHERE UnemploymentRate IS NOT NULL
)
SELECT
    ci.CountryName,
    ci.CityName,
    AVG(ei.AvgWage) AS AvgWageUSD,
    AVG(ei.UnemploymentRate) AS AvgUnemploymentRate,
    AVG(ei.UnemploymentRate) - na.AvgUnemployment AS StressDelta
FROM ECONOMICINDICATOR AS ei
JOIN CITY AS ci
    ON ci.CountryName = ei.CountryName
   AND ci.CityName = ei.CityName
JOIN ECONOMICPERIOD AS ep
    ON ep.Id = ei.EconomicPeriodId
CROSS JOIN national_avg AS na
WHERE ei.AvgWage IS NOT NULL
  AND ei.UnemploymentRate IS NOT NULL
GROUP BY ci.CountryName, ci.CityName, na.AvgUnemployment
HAVING AVG(ei.UnemploymentRate) > na.AvgUnemployment
ORDER BY StressDelta DESC
LIMIT 100;
"""


SECTOR_CONCENTRATION_QUERY = """
SELECT
    s.Name AS SectorName,
    SUM(r.RevenueUSD) AS SectorRevenueUSD
FROM SECTOR AS s
JOIN BUSINESS AS b
    ON b.SectorName = s.Name
JOIN REVENUE AS r
    ON r.BusinessId = b.Id
GROUP BY s.Name
HAVING SUM(r.RevenueUSD) IS NOT NULL;
"""


COMPLIANCE_GAP_QUERY = """
SELECT
    COALESCE(reg.RegistrationType, 'Unregistered') AS RegistrationType,
    COALESCE(reg.Status, 'Missing') AS RegistrationStatus,
    COUNT(*) AS BusinessTotal,
    SUM(CASE WHEN reg.Status = 'Active' THEN 1 ELSE 0 END) AS ActiveBusinesses,
    SUM(CASE WHEN reg.Status <> 'Active' OR reg.Status IS NULL THEN 1 ELSE 0 END) AS AtRiskBusinesses
FROM BUSINESS AS b
LEFT JOIN REGISTRATION AS reg
    ON reg.Id = b.RegistrationId
GROUP BY COALESCE(reg.RegistrationType, 'Unregistered'), COALESCE(reg.Status, 'Missing')
HAVING BusinessTotal > 0;
"""


PRODUCTIVITY_QUERY = """
WITH business_perf AS (
    SELECT
        b.Id AS BusinessId,
        b.Name AS BusinessName,
        SUM(r.RevenueUSD) AS TotalRevenueUSD,
        COUNT(DISTINCT e.SSN) AS Headcount
    FROM BUSINESS AS b
    LEFT JOIN REVENUE AS r
        ON r.BusinessId = b.Id
    LEFT JOIN EMPLOYEE AS e
        ON e.BusinessId = b.Id
    GROUP BY b.Id, b.Name
)
SELECT
    BusinessId,
    BusinessName,
    TotalRevenueUSD,
    Headcount,
    TotalRevenueUSD / NULLIF(Headcount, 0) AS RevenuePerEmployee
FROM business_perf
WHERE Headcount >= 25
  AND TotalRevenueUSD IS NOT NULL
    AND TotalRevenueUSD > 0;
"""


SECTOR_LABOR_GDP_QUERY = """
WITH sector_mix AS (
    SELECT
        s.Name AS SectorName,
        COUNT(DISTINCT e.SSN) AS Headcount,
        SUM(r.RevenueUSD) AS SectorRevenueUSD,
        AVG(ei.GDP) AS LinkedGDP
    FROM SECTOR AS s
    LEFT JOIN BUSINESS AS b
        ON b.SectorName = s.Name
    LEFT JOIN EMPLOYEE AS e
        ON e.BusinessId = b.Id
    LEFT JOIN REVENUE AS r
        ON r.BusinessId = b.Id
    LEFT JOIN ECONOMICINDICATOR AS ei
        ON ei.Id = s.EconomicIndicatorId
    GROUP BY s.Name
)
SELECT
    SectorName,
    Headcount,
    SectorRevenueUSD,
    LinkedGDP,
    SectorRevenueUSD / NULLIF(Headcount, 0) AS RevenuePerEmployee,
    SectorRevenueUSD / NULLIF(LinkedGDP, 0) AS RevenueToGDPRatio
FROM sector_mix
WHERE Headcount IS NOT NULL AND SectorRevenueUSD IS NOT NULL AND LinkedGDP IS NOT NULL;
"""


def plot_labor_stress(df: pd.DataFrame) -> None:
    if df.empty:
        print("Labor stress query returned no rows. Skipping figure.")
        return

    fig, ax = plt.subplots(figsize=(9, 6))
    scatter = ax.scatter(
        df["AvgUnemploymentRate"],
        df["AvgWageUSD"],
        c=df["StressDelta"],
        cmap="plasma",
        s=80,
        edgecolor="black",
        alpha=0.8,
    )
    ax.set_xlabel("Average Unemployment Rate (%)")
    ax.set_ylabel("Average Wage (USD)")
    ax.set_title("Labor Stress: High Unemployment Despite Rising Wages")
    cbar = fig.colorbar(scatter, ax=ax)
    cbar.set_label("Stress Delta vs National Avg (pp)")

    for _, row in df.nlargest(3, "StressDelta").iterrows():
        ax.annotate(
            f"{row['CityName']}, {row['CountryName']}",
            (row["AvgUnemploymentRate"], row["AvgWageUSD"]),
            textcoords="offset points",
            xytext=(5, 5),
            fontsize=8,
        )

    fig.tight_layout()
    fig.savefig(FIG_DIR / "labor_stress.png", dpi=150)
    plt.close(fig)


def plot_sector_concentration(df: pd.DataFrame) -> None:
    if df.empty:
        print("Sector concentration query returned no rows. Skipping figure.")
        return

    df["RevenueShare"] = df["SectorRevenueUSD"] / df["SectorRevenueUSD"].sum()
    df = df.sort_values("RevenueShare", ascending=False)

    fig, ax = plt.subplots(figsize=(8, 6))
    if squarify:
        squarify.plot(
            sizes=df["RevenueShare"],
            label=[f"{row.SectorName}\n{row.RevenueShare:.1%}" for row in df.itertuples()],
            alpha=0.85,
            color=sns.color_palette("viridis", len(df)),
            ax=ax,
            text_kwargs={"fontsize": 9, "color": "white"},
        )
        ax.set_title("Sector Revenue Concentration (Treemap)")
        ax.axis("off")
    else:  # Fallback to bar chart without extra dependency
        sns.barplot(
            data=df,
            y="SectorName",
            x="RevenueShare",
            palette="viridis",
            ax=ax,
        )
        ax.set_xlabel("Revenue Share")
        ax.set_ylabel("Sector")
        ax.set_title("Sector Revenue Concentration")
        ax.xaxis.set_major_formatter(FuncFormatter(lambda x, pos: f"{x:.0%}"))

    fig.tight_layout()
    fig.savefig(FIG_DIR / "sector_revenue_concentration.png", dpi=150)
    plt.close(fig)


def plot_compliance_risk(df: pd.DataFrame) -> None:
    if df.empty:
        print("Compliance query returned no rows. Skipping figure.")
        return

    df = df.sort_values("AtRiskBusinesses", ascending=False)
    df["Active"] = df["ActiveBusinesses"]
    df["At Risk"] = df["AtRiskBusinesses"]
    plot_df = df[["RegistrationType", "Active", "At Risk"]].set_index("RegistrationType")

    fig, ax = plt.subplots(figsize=(9, 6))
    bottom = None
    colors = sns.color_palette("Set2", n_colors=2)
    for idx, col in enumerate(["Active", "At Risk"]):
        values = plot_df[col]
        ax.barh(
            plot_df.index,
            values,
            left=bottom,
            label=col,
            color=colors[idx],
        )
        bottom = values if bottom is None else bottom + values

    ax.set_xlabel("Number of Businesses")
    ax.set_ylabel("Registration Type")
    ax.set_title("Registration Compliance Exposure")
    ax.legend()
    fig.tight_layout()
    fig.savefig(FIG_DIR / "registration_compliance.png", dpi=150)
    plt.close(fig)


def plot_productivity_leaderboard(df: pd.DataFrame) -> None:
    if df.empty:
        print("Productivity query returned no rows. Skipping figure.")
        return

    df = df.sort_values("RevenuePerEmployee", ascending=False)
    top5 = df.head(5).assign(Band="Top")
    bottom5 = df.tail(5).assign(Band="Bottom")
    plot_df = pd.concat([top5, bottom5], ignore_index=True)
    plot_df["Label"] = plot_df["BusinessName"].str.wrap(20)

    fig, ax = plt.subplots(figsize=(10, 6))
    sns.barplot(
        data=plot_df,
        x="RevenuePerEmployee",
        y="Label",
        hue="Band",
        dodge=False,
        palette={"Top": "#238b45", "Bottom": "#cb181d"},
        ax=ax,
    )
    ax.set_xlabel("Revenue per Employee (USD)")
    ax.set_ylabel("Business")
    ax.set_title("Productivity Leaderboard (Top vs Bottom)")
    ax.legend(title="")
    fig.tight_layout()
    fig.savefig(FIG_DIR / "productivity_leaderboard.png", dpi=150)
    plt.close(fig)


def plot_sector_labor_vs_gdp(df: pd.DataFrame) -> None:
    if df.empty:
        print("Sector labor vs GDP query returned no rows. Skipping figure.")
        return

    df = df.sort_values("RevenueToGDPRatio", ascending=False)
    fig, ax1 = plt.subplots(figsize=(11, 6))

    color_bar = "#4daf4a"
    color_line = "#377eb8"

    positions = range(len(df))

    ax1.bar(
        positions,
        df["Headcount"],
        color=color_bar,
        alpha=0.8,
        label="Headcount",
    )
    ax1.set_ylabel("Headcount", color=color_bar)
    ax1.tick_params(axis="y", labelcolor=color_bar)
    ax1.set_xticks(list(positions))
    ax1.set_xticklabels(df["SectorName"], rotation=35, ha="right")

    ax2 = ax1.twinx()
    ax2.plot(
        positions,
        df["RevenueToGDPRatio"],
        color=color_line,
        marker="o",
        linewidth=2,
        label="Revenue-to-GDP Ratio",
    )
    ax2.set_ylabel("Revenue/GDP Ratio", color=color_line)
    ax2.tick_params(axis="y", labelcolor=color_line)

    ax1.set_title("Sector Labor vs GDP Contribution")

    lines = ax1.get_legend_handles_labels()
    lines2 = ax2.get_legend_handles_labels()
    ax1.legend(lines[0] + lines2[0], lines[1] + lines2[1], loc="upper right")

    fig.tight_layout()
    fig.savefig(FIG_DIR / "sector_labor_vs_gdp.png", dpi=150)
    plt.close(fig)


Visualization = Tuple[str, str, Callable[[pd.DataFrame], None]]


VISUALIZATIONS: Tuple[Visualization, ...] = (
    ("Labor Stress", LABOR_STRESS_QUERY, plot_labor_stress),
    ("Sector Concentration", SECTOR_CONCENTRATION_QUERY, plot_sector_concentration),
    ("Registration Compliance", COMPLIANCE_GAP_QUERY, plot_compliance_risk),
    ("Productivity Leaderboard", PRODUCTIVITY_QUERY, plot_productivity_leaderboard),
    ("Sector Labor vs GDP", SECTOR_LABOR_GDP_QUERY, plot_sector_labor_vs_gdp),
)


def main() -> None:
    sns.set_theme(style="whitegrid")
    params = get_conn_params()
    print(f"Connecting to MySQL at {params['host']}:{params['port']} (db={params['database']})...")
    with closing(mysql.connector.connect(**params)) as conn:
        for name, sql, plotter in VISUALIZATIONS:
            print(f"Running query for {name}...")
            df = run_query(conn, sql)
            print(f"Fetched {len(df):,} rows. Building visualization...")
            plotter(df)
    print(f"Done. Figures stored under: {FIG_DIR}")


if __name__ == "__main__":
    main()
