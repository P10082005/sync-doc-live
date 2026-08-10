import { useState } from "react";
import { LayoutGrid, List, FolderOpen, MoreVertical, Plus, X, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const folders = [
  { id: 1, name: "Marketing Assets", color: "#22c55e", items: 42,  size: "2.1 GB",  shared: "7 people",  updated: "5m ago" },
  { id: 2, name: "Engineering Docs",  color: "#3b82f6", items: 156, size: "8.1 GB",  shared: "13 people", updated: "5m ago" },
  { id: 3, name: "Legal Archives",    color: "#a855f7", items: 8,   size: "12 MB",   shared: null,        updated: "Locked" },
  { id: 4, name: "Product Design",    color: "#f97316", items: 34,  size: "4.5 GB",  shared: "5 people",  updated: "2h ago" },
  { id: 5, name: "HR Documents",      color: "#ec4899", items: 67,  size: "890 MB",  shared: "3 people",  updated: "Yesterday" },
  { id: 6, name: "Finance Reports",   color: "#14b8a6", items: 23,  size: "1.2 GB",  shared: "4 people",  updated: "2 days ago" },
];

const destFolders = [
  { id: "root",        name: "Root Directory",   sub: "Base workspace level",              color: "#94a3b8" },
  { id: "marketing",   name: "Marketing Assets",  sub: "42 items · Shared with 7 people",  color: "#22c55e" },
  { id: "engineering", name: "Engineering Docs",  sub: "156 items · Shared with 13 people", color: "#3b82f6" },
  { id: "legal",       name: "Legal Archives",    sub: "Private",                            color: "#a855f7" },
];

export default function FoldersPage() {
  const nav = useNavigate();
  const [view, setView]           = useState<"grid" | "list">("grid");
  const [showModal, setShowModal] = useState(false);
  const [dest, setDest]           = useState("marketing");

  return (
    <div className="page-wrapper">

      <div className="folders-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Folders</h1>
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Organize your collaborative documents and assets.</p>
        </div>
        <div style={{ display: "flex", gap: 8, alignSelf: "flex-start" }}>
          <div style={{ display: "flex", background: "#f1f5f9", borderRadius: 999, padding: 3, gap: 2 }}>
            {([["grid", LayoutGrid], ["list", List]] as const).map(([id, Icon]) => (
              <button key={id} onClick={() => setView(id)}
                style={{ width: 34, height: 34, borderRadius: 999, border: "none", background: view === id ? "white" : "transparent", color: view === id ? "#2563eb" : "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: view === id ? "0 1px 4px rgba(0,0,0,0.10)" : "none", transition: "all 0.15s" }}>
                <Icon size={14} />
              </button>
            ))}
          </div>
          <button className="btn-primary" style={{ height: 42, borderRadius: 999, fontSize: 13, padding: "0 16px" }}>
            <Plus size={14} /> New Folder
          </button>
        </div>
      </div>

      {/* Grid */}
      {view === "grid" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
          {folders.map(f => (
            <div key={f.id} onClick={() => nav("/documents")}
              style={{ background: "white", borderRadius: 18, border: "1.5px solid #f1f5f9", padding: "18px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#dbeafe"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#f1f5f9"; }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: f.color + "22", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FolderOpen size={20} style={{ color: f.color }} />
                </div>
                <button onClick={e => { e.stopPropagation(); setShowModal(true); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#cbd5e1", padding: 3 }}>
                  <MoreVertical size={15} />
                </button>
              </div>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#1e293b", marginBottom: 3 }}>{f.name}</p>
              <p style={{ fontSize: 12, color: "#64748b" }}>{f.items} items · {f.size}</p>
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{f.shared ? `Shared with ${f.shared}` : "Private"}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>Updated {f.updated}</span>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: f.shared ? "#22c55e" : "#e2e8f0" }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List */}
      {view === "list" && (
        <div style={{ background: "white", borderRadius: 18, border: "1.5px solid #f1f5f9", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div className="folders-table-header" style={{ padding: "10px 16px", background: "#f8fafc", borderBottom: "1px solid #f1f5f9", fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            <div>Name</div><div>Items</div><div>Size</div><div>Shared</div><div style={{ textAlign: "right" }}>Actions</div>
          </div>
          {folders.map(f => (
            <div key={f.id} className="folders-table-row"
              onClick={() => nav("/documents")}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "#f8fafc"}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "white"}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: f.color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <FolderOpen size={16} style={{ color: f.color }} />
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</p>
              </div>
              <div className="list-row-meta">
                <span>{f.items} items</span><span>· {f.size}</span><span>· {f.shared ? f.shared : "Private"}</span>
              </div>
              <p className="folders-col" style={{ fontSize: 12, color: "#64748b" }}>{f.items}</p>
              <p className="folders-col" style={{ fontSize: 12, color: "#64748b" }}>{f.size}</p>
              <p className="folders-col" style={{ fontSize: 12, color: f.shared ? "#64748b" : "#94a3b8" }}>{f.shared ? f.shared : "Private"}</p>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <button onClick={e => { e.stopPropagation(); setShowModal(true); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#cbd5e1" }}>
                  <MoreVertical size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Move modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(15,23,42,0.40)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "white", borderRadius: 22, width: "100%", maxWidth: 420, boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 20px", borderBottom: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 38, height: 38, background: "#eff6ff", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FolderOpen size={18} style={{ color: "#2563eb" }} />
                </div>
                <div>
                  <h2 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>Move "Finance Reports"</h2>
                  <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 1 }}>Select a destination folder</p>
                </div>
              </div>
              <button onClick={() => setShowModal(false)} style={{ width: 32, height: 32, borderRadius: 9, border: "none", background: "#f1f5f9", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}><X size={15} /></button>
            </div>
            <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 7 }}>
              {destFolders.map(df => (
                <button key={df.id} onClick={() => setDest(df.id)}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, border: "none", background: dest === df.id ? "#eff6ff" : "#f8fafc", cursor: "pointer", textAlign: "left", width: "100%", outline: dest === df.id ? "1.5px solid #93c5fd" : "1.5px solid transparent", transition: "all 0.15s" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: df.color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <FolderOpen size={16} style={{ color: df.color }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: dest === df.id ? "#1d4ed8" : "#1e293b" }}>{df.name}</p>
                    <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>{df.sub}</p>
                  </div>
                  {dest === df.id && <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Check size={12} style={{ color: "white" }} /></div>}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, padding: "14px 16px", borderTop: "1px solid #f1f5f9" }}>
              <button className="btn-secondary" onClick={() => setShowModal(false)} style={{ flex: 1, height: 44, borderRadius: 999, fontSize: 13 }}>Cancel</button>
              <button className="btn-primary" onClick={() => setShowModal(false)} style={{ flex: 1, height: 44, borderRadius: 999, fontSize: 13 }}>Move Here</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
