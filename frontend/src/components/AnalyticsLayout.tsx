import type { ReactNode } from "react";
import { useState } from "react";

type AnalyticsLayoutProps = {
  title: string;
  description: string;
  filters?: ReactNode;
  chart?: ReactNode;
  table: ReactNode;
  sqlSnippet: string;
};

export const AnalyticsLayout = ({
  title,
  description,
  filters,
  chart,
  table,
  sqlSnippet,
}: AnalyticsLayoutProps) => {
  const [showSql, setShowSql] = useState(false);

  return (
    <div className="analytics-page">
      <header className="analytics-head">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      {filters && <div className="analytics-controls">{filters}</div>}
      {chart && <div className="analytics-chart">{chart}</div>}
      <div className="analytics-table">{table}</div>

      <button type="button" className="sql-toggle" onClick={() => setShowSql((prev) => !prev)}>
        {showSql ? "Hide SQL" : "Show SQL"}
      </button>
      {showSql && (
        <pre className="sql-panel">
          <code>{sqlSnippet}</code>
        </pre>
      )}
    </div>
  );
};
