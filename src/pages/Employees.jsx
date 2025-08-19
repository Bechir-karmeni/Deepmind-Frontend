import React, { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Search,
  Filter,
  Users,
  Activity,
  Briefcase,
} from "lucide-react";

/** -----------------------
 * Tiny style helpers
 * (kept inline so you don’t need any new CSS files)
 * ----------------------*/
const card = {
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 16,
  padding: 16,
};
const h2 = { fontSize: 28, fontWeight: 700, margin: "0 0 16px" };
const grid = { display: "grid", gap: 12 };
const button = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  background: "#fff",
  cursor: "pointer",
};
const primary = { ...button, background: "#4f46e5", borderColor: "#4f46e5", color: "#fff" };
const input = {
  height: 40,
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  padding: "0 12px",
  outline: "none",
};
const select = input;

/** -----------------------
 * Mock data (replace with API later)
 * ----------------------*/
const MOCK = [
  {
    id: "u_001",
    name: "Amine B.",
    role: "Software Engineer",
    department: "Engineering",
    manager: "Mouna L.",
    status: "Active",
    lastAssessment: "2025-07-04",
    risk: 18,
  },
  {
    id: "u_002",
    name: "Sara K.",
    role: "Data Analyst",
    department: "Analytics",
    manager: "Youssef T.",
    status: "Active",
    lastAssessment: "2025-07-10",
    risk: 12,
  },
  {
    id: "u_003",
    name: "Hind E.",
    role: "Customer Success",
    department: "Support",
    manager: "Imane B.",
    status: "On Leave",
    lastAssessment: "2025-06-22",
    risk: 33,
  },
  {
    id: "u_004",
    name: "Omar R.",
    role: "Product Manager",
    department: "Product",
    manager: "Mehdi O.",
    status: "Active",
    lastAssessment: "2025-07-02",
    risk: 27,
  },
  {
    id: "u_005",
    name: "Khalid S.",
    role: "HR Specialist",
    department: "People",
    manager: "Nadia D.",
    status: "Inactive",
    lastAssessment: "2025-05-12",
    risk: 45,
  },
];

/** -----------------------
 * Small UI atoms
 * ----------------------*/
function Badge({ tone = "gray", children }) {
  const map = {
    gray: { bg: "#f1f5f9", color: "#0f172a" },
    green: { bg: "#ecfdf5", color: "#065f46" },
    yellow: { bg: "#fffbeb", color: "#92400e" },
    red: { bg: "#fef2f2", color: "#991b1b" },
  };
  const c = map[tone] || map.gray;
  return (
    <span
      style={{
        background: c.bg,
        color: c.color,
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 12,
        border: "1px solid #e5e7eb",
      }}
    >
      {children}
    </span>
  );
}

function RiskBar({ value }) {
  const color = value < 20 ? "#10b981" : value < 40 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ width: 140 }}>
      <div
        style={{
          height: 8,
          width: "100%",
          background: "#eef2ff",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div style={{ width: `${value}%`, background: color, height: 8 }} />
      </div>
      <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>{value}%</div>
    </div>
  );
}

/** -----------------------
 * Modal
 * ----------------------*/
function Modal({ open, title, onClose, children, actions }) {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15,23,42,.25)",
        display: "grid",
        placeItems: "center",
        zIndex: 50,
        padding: 16,
      }}
      onClick={onClose}
    >
      <div style={{ ...card, maxWidth: 640, width: "100%" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{title}</h3>
          <button style={button} onClick={onClose}>
            Close
          </button>
        </div>
        <div style={{ marginTop: 8 }}>{children}</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
          {actions}
        </div>
      </div>
    </div>
  );
}

/** -----------------------
 * Main page
 * ----------------------*/
export default function Employees() {
  const [rows, setRows] = useState(MOCK);
  const [q, setQ] = useState("");
  const [dep, setDep] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  // modal state
  const empty = {
    id: "",
    name: "",
    role: "",
    department: "",
    manager: "",
    status: "Active",
    lastAssessment: new Date().toISOString().slice(0, 10),
    risk: 10,
  };
  const [editing, setEditing] = useState(null); // row or null
  const [form, setForm] = useState(empty);

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(rows.map((r) => r.department)))],
    [rows]
  );

  const filtered = rows.filter((r) => {
    const matchQ =
      !q ||
      r.name.toLowerCase().includes(q.toLowerCase()) ||
      r.role.toLowerCase().includes(q.toLowerCase()) ||
      r.manager.toLowerCase().includes(q.toLowerCase());
    const matchDep = dep === "All" || r.department === dep;
    const matchStatus = status === "All" || r.status === status;
    return matchQ && matchDep && matchStatus;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  const stats = useMemo(() => {
    const all = rows.length;
    const active = rows.filter((r) => r.status === "Active").length;
    const leave = rows.filter((r) => r.status === "On Leave").length;
    const avgRisk = Math.round(rows.reduce((a, b) => a + b.risk, 0) / (rows.length || 1));
    return { all, active, leave, avgRisk };
  }, [rows]);

  function openAdd() {
    setEditing(null);
    setForm({ ...empty, id: `u_${Math.random().toString(36).slice(2, 6)}` });
  }
  function openEdit(row) {
    setEditing(row.id);
    setForm({ ...row });
  }
  function saveForm() {
    if (editing) {
      setRows((rs) => rs.map((r) => (r.id === editing ? { ...form } : r)));
    } else {
      setRows((rs) => [{ ...form }, ...rs]);
    }
    setEditing(null);
    setForm(empty);
  }
  function remove(id) {
    if (confirm("Archive this employee?")) {
      setRows((rs) => rs.filter((r) => r.id !== id));
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h1 style={h2}>Employee Management Page</h1>

      {/* Quick Stats */}
      <div style={{ ...grid, gridTemplateColumns: "repeat(4, minmax(0,1fr))", marginBottom: 12 }}>
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#64748b", fontSize: 13 }}>Total Employees</span>
            <Users size={16} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.all}</div>
        </div>

        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#64748b", fontSize: 13 }}>Active</span>
            <Briefcase size={16} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.active}</div>
        </div>

        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#64748b", fontSize: 13 }}>On Leave</span>
            <Briefcase size={16} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.leave}</div>
        </div>

        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#64748b", fontSize: 13 }}>Average Risk</span>
            <Activity size={16} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{stats.avgRisk}%</div>
        </div>
      </div>

      {/* Actions & Filters */}
      <div style={{ ...card, marginBottom: 12 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto auto auto auto",
            gap: 8,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <Search
                size={16}
                style={{ position: "absolute", left: 12, top: 12, color: "#94a3b8" }}
              />
              <input
                style={{ ...input, paddingLeft: 34, width: "100%" }}
                placeholder="Search name, role, manager…"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Filter size={16} color="#64748b" />
            <select
              style={select}
              value={dep}
              onChange={(e) => {
                setDep(e.target.value);
                setPage(1);
              }}
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              style={select}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              {["All", "Active", "On Leave", "Inactive"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <button style={button}>
            <Upload size={16} />
            Import CSV
          </button>

          <button style={primary} onClick={openAdd}>
            <Plus size={16} />
            Add Employee
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={card}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#64748b", fontSize: 12 }}>
                <th style={{ padding: "10px 8px" }}>Name</th>
                <th style={{ padding: "10px 8px" }}>Role</th>
                <th style={{ padding: "10px 8px" }}>Department</th>
                <th style={{ padding: "10px 8px" }}>Manager</th>
                <th style={{ padding: "10px 8px" }}>Status</th>
                <th style={{ padding: "10px 8px" }}>Last Assessment</th>
                <th style={{ padding: "10px 8px" }}>Risk</th>
                <th style={{ padding: "10px 8px", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {current.map((r) => (
                <tr key={r.id} style={{ borderTop: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "12px 8px", fontWeight: 600 }}>{r.name}</td>
                  <td style={{ padding: "12px 8px" }}>{r.role}</td>
                  <td style={{ padding: "12px 8px" }}>{r.department}</td>
                  <td style={{ padding: "12px 8px" }}>{r.manager}</td>
                  <td style={{ padding: "12px 8px" }}>
                    {r.status === "Active" && <Badge tone="green">Active</Badge>}
                    {r.status === "On Leave" && <Badge tone="yellow">On Leave</Badge>}
                    {r.status === "Inactive" && <Badge tone="red">Inactive</Badge>}
                  </td>
                  <td style={{ padding: "12px 8px" }}>
                    {new Date(r.lastAssessment).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "12px 8px" }}>
                    <RiskBar value={r.risk} />
                  </td>
                  <td style={{ padding: "12px 8px", textAlign: "right" }}>
                    <div style={{ display: "inline-flex", gap: 6 }}>
                      <button style={button} onClick={() => openEdit(r)}>
                        <Pencil size={16} />
                        Edit
                      </button>
                      <button style={button} onClick={() => remove(r.id)}>
                        <Trash2 size={16} />
                        Archive
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {current.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ padding: 20, textAlign: "center", color: "#64748b" }}>
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 12,
          }}
        >
          <div style={{ color: "#64748b", fontSize: 13 }}>
            Showing <b>{current.length}</b> of <b>{total}</b>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              style={button}
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gap: 6,
                alignItems: "center",
              }}
            >
              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1;
                const active = p === page;
                return (
                  <button
                    key={p}
                    style={{
                      ...button,
                      padding: "8px 12px",
                      background: active ? "#eef2ff" : "#fff",
                      borderColor: active ? "#6366f1" : "#e5e7eb",
                      color: active ? "#4f46e5" : "#0f172a",
                    }}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
            <button
              style={button}
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={!!form.id && (editing !== null || (editing === null && form.name !== ""))}
        title={editing ? "Edit Employee" : "Add Employee"}
        onClose={() => {
          setEditing(null);
          setForm(empty);
        }}
        actions={
          <>
            <button
              style={button}
              onClick={() => {
                setEditing(null);
                setForm(empty);
              }}
            >
              Cancel
            </button>
            <button style={primary} onClick={saveForm}>
              Save
            </button>
          </>
        }
      >
        <div style={{ ...grid, gridTemplateColumns: "1fr 1fr" }}>
          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Full Name</div>
            <input
              style={{ ...input, width: "100%" }}
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Jane Doe"
            />
          </label>

          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Role</div>
            <input
              style={{ ...input, width: "100%" }}
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              placeholder="Product Manager"
            />
          </label>

          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Department</div>
            <input
              style={{ ...input, width: "100%" }}
              value={form.department}
              onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
              placeholder="Product"
            />
          </label>

          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Manager</div>
            <input
              style={{ ...input, width: "100%" }}
              value={form.manager}
              onChange={(e) => setForm((f) => ({ ...f, manager: e.target.value }))}
              placeholder="Mouna L."
            />
          </label>

          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Status</div>
            <select
              style={{ ...select, width: "100%" }}
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
            >
              {["Active", "On Leave", "Inactive"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Last Assessment</div>
            <input
              type="date"
              style={{ ...input, width: "100%" }}
              value={form.lastAssessment}
              onChange={(e) => setForm((f) => ({ ...f, lastAssessment: e.target.value }))}
            />
          </label>

          <label>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Risk (%)</div>
            <input
              type="number"
              min={0}
              max={100}
              style={{ ...input, width: "100%" }}
              value={form.risk}
              onChange={(e) =>
                setForm((f) => ({ ...f, risk: Math.max(0, Math.min(100, Number(e.target.value))) }))
              }
              placeholder="0 – 100"
            />
          </label>
        </div>
      </Modal>
    </div>
  );
}
