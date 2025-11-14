import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

export type CrudColumn = {
  key: string;
  label: string;
};

export type CrudFormField = {
  name: string;
  label: string;
  type?: "text" | "number" | "select";
  placeholder?: string;
  options?: { label: string; value: string }[];
};

export type CrudPageProps = {
  title: string;
  description: string;
  columns: CrudColumn[];
  data: Array<Record<string, ReactNode>>;
  sortOptions: { label: string; value: string }[];
  sqlSnippet: string;
  filters?: ReactNode;
  insertFields: CrudFormField[];
  bulkLabels?: {
    primary?: string;
    secondary?: string;
  };
  bulkFooter?: ReactNode;
  createRow?: (values: Record<string, string>) => Record<string, ReactNode>;
  editColumnKey?: string;
  bulkEditColumnKey?: string;
};

type TabKey = "browse" | "insert" | "bulk";

export const CrudPage = ({
  title,
  description,
  columns,
  data,
  sortOptions,
  filters,
  insertFields,
  bulkLabels,
  bulkFooter,
  sqlSnippet,
  createRow,
  editColumnKey,
  bulkEditColumnKey,
}: CrudPageProps) => {
  const [tab, setTab] = useState<TabKey>("browse");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(sortOptions[0]?.value ?? "");
  const [showSql, setShowSql] = useState(false);
  const [rows, setRows] = useState(data);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const initialFormValues = useMemo(() => {
    return insertFields.reduce<Record<string, string>>((acc, field) => {
      acc[field.name] = "";
      return acc;
    }, {});
  }, [insertFields]);
  const [formValues, setFormValues] = useState<Record<string, string>>(initialFormValues);

  useEffect(() => {
    setRows(data);
    setSelectedRows([]);
  }, [data]);

  useEffect(() => {
    setFormValues(initialFormValues);
  }, [initialFormValues]);

  const defaultCreateRow = (values: Record<string, string>): Record<string, ReactNode> => {
    const generated: Record<string, ReactNode> = {};
    columns.forEach((column) => {
      generated[column.key] = values[column.key] ?? "—";
    });
    return generated;
  };

  const resolveRowIndex = (row: Record<string, ReactNode>) => rows.indexOf(row);

  const handleDeleteRow = (index: number) => {
    if (index < 0) return;
    setRows((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleEditRow = (index: number) => {
    if (index < 0) return;
    const key = editColumnKey ?? columns[1]?.key ?? columns[0]?.key;
    if (!key) return;
    const column = columns.find((col) => col.key === key);
    if (!column) return;
    const current = rows[index]?.[column.key];
    const next = window.prompt(`Update ${column.label}`, typeof current === "string" ? current : "");
    if (next) {
      setRows((prev) =>
        prev.map((row, idx) => (idx === index ? { ...row, [column.key]: next } : row)),
      );
    }
  };

  const toggleSelectRow = (index: number) => {
    if (index < 0) return;
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((id) => id !== index) : [...prev, index],
    );
  };

  const toggleSelectAll = () => {
    if (selectedRows.length === rows.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(rows.map((_, idx) => idx));
    }
  };

  const handleBulkDelete = () => {
    setRows((prev) => prev.filter((_, idx) => !selectedRows.includes(idx)));
    setSelectedRows([]);
  };

  const handleBulkChange = () => {
    const next = window.prompt("Apply change to selected rows:", "Updated via bulk action");
    if (!next) return;
    const key = bulkEditColumnKey ?? columns[columns.length - 1]?.key;
    if (!key) return;
    setRows((prev) =>
      prev.map((row, idx) => (selectedRows.includes(idx) ? { ...row, [key]: next } : row)),
    );
  };

  const filteredRows = useMemo(() => {
    if (!search.trim()) {
      return rows;
    }
    const q = search.toLowerCase();
    return rows.filter((row) =>
      Object.values(row).some((value) =>
        typeof value === "string" ? value.toLowerCase().includes(q) : false,
      ),
    );
  }, [rows, search]);

  const handleInsert = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const builder = createRow ?? defaultCreateRow;
    const newRow = builder(formValues);
    setRows((prev) => [newRow, ...prev]);
    setFormValues(initialFormValues);
    setTab("browse");
  };

  return (
    <div className="crud-page">
      <header className="crud-head">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>

      <div className="crud-tabs">
        {(["browse", "insert", "bulk"] as TabKey[]).map((key) => (
          <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
            {key === "browse" && "Browse"}
            {key === "insert" && "Insert"}
            {key === "bulk" && "Bulk update / delete"}
          </button>
        ))}
      </div>

      {tab === "browse" && (
        <section className="crud-panel">
          <div className="crud-controls">
            <input
              type="search"
              placeholder="Search by keyword"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <label>
              Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            {filters}
          </div>
          <div className="crud-table-wrapper">
            <table>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.key}>{column.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row, index) => {
                  const rowIndex = resolveRowIndex(row);
                  return (
                    <tr key={`${rowIndex}-${index}`}>
                      {columns.map((column) => (
                        <td key={column.key}>{row[column.key]}</td>
                      ))}
                      <td className="row-actions">
                        <button type="button" onClick={() => handleEditRow(rowIndex)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => handleDeleteRow(rowIndex)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "insert" && (
        <section className="crud-panel form">
          <h2>Add new record</h2>
          <form onSubmit={handleInsert}>
            {insertFields.map((field) => {
              if (field.type === "select" && field.options) {
                return (
                  <label key={field.name}>
                    {field.label}
                    <select
                      name={field.name}
                      value={formValues[field.name] ?? ""}
                      onChange={(event) =>
                        setFormValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                      }
                    >
                      <option value="">Select {field.label.toLowerCase()}</option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              }
              return (
                <label key={field.name}>
                  {field.label}
                  <input
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    value={formValues[field.name] ?? ""}
                    onChange={(event) =>
                      setFormValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                    }
                  />
                </label>
              );
            })}
            <button type="submit">Submit</button>
          </form>
        </section>
      )}

      {tab === "bulk" && (
        <section className="crud-panel">
          <h2>Bulk actions</h2>
          <p>Select multiple rows to delete or reassign them.</p>
          <div className="crud-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      checked={selectedRows.length === rows.length && rows.length > 0}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  {columns.map((column) => (
                    <th key={column.key}>{column.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(index)}
                        onChange={() => toggleSelectRow(index)}
                      />
                    </td>
                    {columns.map((column) => (
                      <td key={column.key}>{row[column.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bulk-actions">
            <button type="button" className="danger" onClick={handleBulkDelete}>
              {bulkLabels?.primary ?? "Delete selected"}
            </button>
            <button type="button" onClick={handleBulkChange}>
              {bulkLabels?.secondary ?? "Update selected"}
            </button>
          </div>
          {bulkFooter}
        </section>
      )}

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
