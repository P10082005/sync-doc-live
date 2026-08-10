import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Calendar, User, Tag, X, Clock, FileText } from "lucide-react";

const results = [
  { id: 1, title: "Product Roadmap 2024 – Q3 Update",    preview: "The primary focus will be on the SyncDoc mobile integration and the new collaborative layouts…", edited: "2h ago",    author: "Sarah Jenkins",  tags: ["STRATEGIC","PRODUCT"] },
  { id: 2, title: "Q2 Financial Performance Analysis",    preview: "Overview of revenue growth across the enterprise sector. SyncDoc pricing adjustments led to a 14% increase…", edited: "May 12", author: "Mark Thompson", tags: ["FINANCE"] },
  { id: 3, title: "Design System Documentation",          preview: "Component library specs and usage guidelines for the SyncDoc enterprise design system…",           edited: "3 days ago", author: "Alex Reed",      tags: ["DESIGN"] },
  { id: 4, title: "Engineering Architecture v3",          preview: "Backend infrastructure plans including microservices migration and new API gateway implementation…", edited: "1 week ago", author: "Jordan Chen",    tags: ["ENGINEERING"] },
];

const tagColors: Record<string, { bg: string; color: string }> = {
  STRATEGIC:   { bg: "#eff6ff", color: "#2563eb" },
  PRODUCT:     { bg: "#f5f3ff", color: "#7c3aed" },
  FINANCE:     { bg: "#f0fdf4", color: "#16a34a" },
  DESIGN:      { bg: "#fdf2f8", color: "#db2777" },
  ENGINEERING: { bg: "#fff7ed", color: "#ea580c" },
};

const recent = ['"User Research Findings"', '"API Keys 2024"', '"Marketing Budget"'];

export default function SearchPage() {
  const nav = useNavigate();
  const [query, setQuery] = useState("");
  const [ownerActive, setOwnerActive] = useState(true);

  return (
    <div className="search-wrapper">
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Find Your Work</h1>
        <p style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Search through all documents, files, and shared resources.</p>
      </div>

      {/* Search box */}
      <div style={{ background: "white", borderRadius: 18, border: "1.5px solid #f1f5f9", padding: "14px 16px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, border: "1.5px solid #e2e8f0", borderRadius: 12, padding: "0 14px", height: 48, background: "#f8fafc" }}>
          <Search size={16} style={{ color: "#94a3b8", flexShrink: 0 }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search document name, content, or tags…"
            style={{ flex: 1, fontSize: 14, color: "#1e293b", background: "transparent", border: "none", outline: "none", minWidth: 0 }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8" }}>Filter:</span>
          <button style={{ display: "flex", alignItems: "center", gap: 5, height: 30, padding: "0 12px", border: "1.5px solid #e2e8f0", borderRadius: 999, background: "white", fontSize: 12, fontWeight: 600, color: "#475569", cursor: "pointer" }}>
            <Calendar size={11} /> Date ▾
          </button>
          {ownerActive ? (
            <button onClick={() => setOwnerActive(false)} style={{ display: "flex", alignItems: "center", gap: 5, height: 30, padding: "0 12px", borderRadius: 999, border: "none", background: "#2563eb", fontSize: 12, fontWeight: 700, color: "white", cursor: "pointer" }}>
              <User size={11} /> Owner: Me <X size={10} />
            </button>
          ) : (
            <button onClick={() => setOwnerActive(true)} style={{ display: "flex", alignItems: "center", gap: 5, height: 30, padding: "0 12px", border: "1.5px solid #e2e8f0", borderRadius: 999, background: "white", fontSize: 12, fontWeight: 600, color: "#475569", cursor: "pointer" }}>
              <User size={11} /> Owner ▾
            </button>
          )}
          <button style={{ display: "flex", alignItems: "center", gap: 5, height: 30, padding: "0 12px", border: "1.5px solid #e2e8f0", borderRadius: 999, background: "white", fontSize: 12, fontWeight: 600, color: "#475569", cursor: "pointer" }}>
            <Tag size={11} /> Tag ▾
          </button>
          <button style={{ fontSize: 12, fontWeight: 600, color: "#2563eb", background: "none", border: "none", cursor: "pointer" }}>Clear all</button>
        </div>
      </div>

      {/* Content */}
      <div className="content-sidebar-layout">
        {/* Results */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 6 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Results (48)</p>
            <span style={{ fontSize: 12, color: "#64748b" }}>Sort: <span style={{ color: "#2563eb", fontWeight: 700, cursor: "pointer" }}>Relevance ▾</span></span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {results.map(r => (
              <div key={r.id} onClick={() => nav(`/editor/${r.id}`)}
                style={{ background: "white", borderRadius: 16, border: "1.5px solid #f1f5f9", padding: "16px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", transition: "all 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#dbeafe"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; (e.currentTarget as HTMLDivElement).style.borderColor = "#f1f5f9"; }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#3b82f6" }}>
                    <FileText size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 3 }}>{r.title}</h3>
                    <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5, marginBottom: 8 }}>{r.preview}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#94a3b8" }}><Clock size={10} /> {r.edited}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#94a3b8" }}><User size={10} /> {r.author}</span>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                        {r.tags.map(tag => {
                          const t = tagColors[tag] || { bg: "#f1f5f9", color: "#64748b" };
                          return <span key={tag} style={{ fontSize: 9, fontWeight: 800, background: t.bg, color: t.color, padding: "2px 7px", borderRadius: 999, textTransform: "uppercase", letterSpacing: "0.06em" }}>{tag}</span>;
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="sidebar-col" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ background: "white", borderRadius: 16, border: "1.5px solid #f1f5f9", padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <p style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Recent Searches</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {recent.map(s => (
                <button key={s} onClick={() => setQuery(s.replace(/"/g, ""))}
                  style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: "#475569", background: "none", border: "none", cursor: "pointer", padding: "3px 0", textAlign: "left" }}>
                  <Clock size={12} style={{ color: "#cbd5e1", flexShrink: 0 }} />{s}
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: "linear-gradient(135deg, #1e3a8a, #2563eb)", borderRadius: 16, padding: 16, color: "white" }}>
            <p style={{ fontSize: 13, fontWeight: 800, marginBottom: 6 }}>Search Intelligence</p>
            <p style={{ fontSize: 12, color: "rgba(219,234,254,0.85)", lineHeight: 1.6, marginBottom: 12 }}>Search inside document images and PDFs using our AI integration.</p>
            <button style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "white", fontSize: 12, fontWeight: 700, padding: "7px 14px", borderRadius: 999, cursor: "pointer" }}>Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}
