import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bookmark, X, Bold, Italic, Underline, Link2, RotateCcw } from "lucide-react";

const versions = [
  { id: "current", label: "Current Version",           user: "Sarah Chen",     time: "Today, 10:42 AM",     initials: "SC", color: "#ec4899", active: true },
  { id: "v2",      label: "Internal Review Milestone", user: "Marcus Thorne",  time: "Yesterday, 4:15 PM",  initials: "MT", color: "#6366f1", bookmarked: true },
  { id: "v3",      label: "Auto-saved draft",           user: "Lena Rodriguez", time: "Yesterday, 11:20 AM", initials: "LR", color: "#14b8a6" },
  { id: "v4",      label: "Client Approval Draft",      user: "Sarah Chen",     time: "Mar 24, 9:05 AM",     initials: "SC", color: "#ec4899", bookmarked: true },
  { id: "v5",      label: "Initial Structure",          user: "Marcus Thorne",  time: "Mar 20, 2:40 PM",     initials: "MT", color: "#94a3b8" },
];

export default function VersionHistoryPage() {
  const nav = useNavigate();
  const [sel, setSel] = useState("v2");
  const selVer = versions.find(v => v.id === sel);

  return (
    <div className="version-history-root">

      {/* Timeline */}
      <div className="version-timeline">
        <div style={{ padding: "14px 14px 10px", borderBottom: "1px solid #f1f5f9", flexShrink: 0 }}>
          <h2 style={{ fontSize: 14, fontWeight: 800, color: "#0f172a" }}>Timeline</h2>
        </div>
        <div style={{ padding: "8px 10px 4px", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, height: 34, padding: "0 10px", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 999 }}>
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4" stroke="#94a3b8" strokeWidth="1.5" /><path d="M10 10l2 2" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" /></svg>
            <input placeholder="Filter…" style={{ flex: 1, fontSize: 12, background: "transparent", border: "none", outline: "none", color: "#0f172a" }} />
          </div>
        </div>
        <div style={{ overflowY: "auto", padding: "4px 8px 10px" }}>
          {versions.map(v => (
            <button key={v.id} onClick={() => setSel(v.id)}
              style={{ width: "100%", textAlign: "left", marginBottom: 4, padding: "10px 10px", borderRadius: 12, border: "none", background: sel === v.id ? "#eff6ff" : "transparent", outline: sel === v.id ? "1.5px solid #bfdbfe" : "1.5px solid transparent", cursor: "pointer", transition: "all 0.15s" }}
              onMouseEnter={e => { if (sel !== v.id) (e.currentTarget as HTMLButtonElement).style.background = "#f8fafc"; }}
              onMouseLeave={e => { if (sel !== v.id) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1, minWidth: 0, paddingRight: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap", marginBottom: 4 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#1e293b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.label}</p>
                    {v.active && <span style={{ fontSize: 8, fontWeight: 800, background: "#dcfce7", color: "#16a34a", padding: "1px 5px", borderRadius: 999, flexShrink: 0 }}>ACTIVE</span>}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 16, height: 16, borderRadius: "50%", background: v.color, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 7, fontWeight: 800, flexShrink: 0 }}>{v.initials}</div>
                    <span style={{ fontSize: 11, color: "#64748b" }}>{v.user}</span>
                  </div>
                  <p style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>{v.time}</p>
                </div>
                {v.bookmarked && <Bookmark size={12} style={{ color: "#3b82f6", flexShrink: 0, fill: "#3b82f6" }} />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Preview pane */}
      <div className="version-preview">
        <div style={{ background: "white", borderBottom: "1px solid #f1f5f9", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", flexShrink: 0 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: 12, color: "#64748b" }}>Viewing: </span>
            <span style={{ fontSize: 12, fontWeight: 800, color: "#2563eb" }}>{selVer?.label}</span>
            <span style={{ fontSize: 11, color: "#94a3b8", marginLeft: 6 }}>by {selVer?.user}</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button className="btn-secondary" style={{ height: 36, borderRadius: 999, fontSize: 12, padding: "0 12px" }}><RotateCcw size={13} /> Copy</button>
            <button className="btn-primary" style={{ height: 36, borderRadius: 999, fontSize: 12, padding: "0 12px" }}>Restore</button>
            <button onClick={() => nav(-1)} style={{ width: 34, height: 34, borderRadius: 9, border: "none", background: "#f1f5f9", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}><X size={14} /></button>
          </div>
        </div>

        <div style={{ background: "white", borderBottom: "1px solid #f8fafc", padding: "7px 16px", display: "flex", gap: 3, flexShrink: 0 }}>
          {[Bold, Italic, Underline, Link2, Bookmark].map((Icon, i) => (
            <button key={i} style={{ width: 30, height: 30, borderRadius: 7, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#f1f5f9"; e.currentTarget.style.color = "#1e293b"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; }}>
              <Icon size={13} />
            </button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>
          <div style={{ maxWidth: 680, margin: "0 auto", background: "white", borderRadius: 20, border: "1.5px solid #f1f5f9", padding: "28px 24px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em" }}>CONFIDENTIAL</span>
              <span style={{ color: "#e2e8f0" }}>·</span>
              <span style={{ fontSize: 10, color: "#94a3b8" }}>Project: Phoenix</span>
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: "#0f172a", letterSpacing: "-0.5px", lineHeight: 1.2, marginBottom: 24 }}>Q2 Growth Strategy &amp; Market Expansion</h1>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1e293b", marginBottom: 10 }}>Executive Summary</h2>
            <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginBottom: 20 }}>
              This document outlines our comprehensive approach to market dominance. Following the <span style={{ textDecoration: "line-through", color: "#94a3b8" }}>mediocre</span>{" "}<span style={{ borderBottom: "2px solid #3b82f6" }}>exceptional</span>{" "}performance in Q1, we are doubling down on core enterprise offerings.
            </p>
            <div style={{ borderLeft: "4px solid #2563eb", paddingLeft: 18, marginBottom: 20 }}>
              <p style={{ fontSize: 11, fontWeight: 800, color: "#2563eb", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>★ Strategic Priorities</p>
              {["Accelerate customer acquisition through targeted ABM campaigns.", "Launch SyncDoc Enterprise Plus with advanced security.", "Reduce churn rate to under 3.5%."].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <span style={{ color: "#3b82f6", flexShrink: 0, marginTop: 3 }}>•</span>
                  <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7 }}>{text}</p>
                </div>
              ))}
            </div>
            <div style={{ background: "#f8fafc", borderRadius: 12, border: "1.5px solid #f1f5f9", padding: "20px", textAlign: "center", color: "#94a3b8", fontSize: 13 }}>[ Version Analytics Chart ]</div>
          </div>
        </div>
      </div>
    </div>
  );
}
