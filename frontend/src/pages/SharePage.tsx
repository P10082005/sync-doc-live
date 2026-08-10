import { useState } from "react";
import { X, Search, ChevronDown, Download, FileText, Code, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const people = [
  { name: "Alex Rivera (You)", email: "alex.rivera@syncdoc.io", role: "OWNER",  initials: "AR", color: "#f59e0b" },
  { name: "Jordan Smith",      email: "jordan@designteam.com",  role: "Editor", initials: "JS", color: "#6366f1" },
  { name: "Sarah Chen",        email: "s.chen@enterprise.org",  role: "Viewer", initials: "SC", color: "#ec4899" },
];

const formats = [
  { id: "pdf",  icon: <FileText size={18} style={{ color: "#ef4444" }} />, iconBg: "#fef2f2", label: "PDF Document",  desc: "Best for printing." },
  { id: "html", icon: <Code     size={18} style={{ color: "#3b82f6" }} />, iconBg: "#eff6ff", label: "HTML Web Page", desc: "Self-contained web file." },
  { id: "md",   icon: <FileText size={18} style={{ color: "#64748b" }} />, iconBg: "#f8fafc", label: "Markdown",      desc: "Plain text for developers." },
];

export default function SharePage() {
  const nav = useNavigate();
  const [fmt, setFmt]           = useState("pdf");
  const [comments, setComments] = useState(false);
  const [email, setEmail]       = useState("");

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(15,23,42,0.45)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 14 }}>
      <div style={{ background: "white", borderRadius: 22, width: "100%", maxWidth: 680, boxShadow: "0 32px 80px rgba(0,0,0,0.22)", overflow: "hidden", maxHeight: "90dvh", overflowY: "auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "18px 20px", borderBottom: "1px solid #f1f5f9" }}>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>Share Document</h2>
            <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Manage who has access to this document.</p>
          </div>
          <button onClick={() => nav(-1)} style={{ width: 32, height: 32, borderRadius: 9, border: "none", background: "#f1f5f9", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", flexShrink: 0 }}><X size={15} /></button>
        </div>

        <div className="share-modal-body">

          {/* Left — Share */}
          <div className="share-modal-section">
            <p style={{ fontSize: 13, fontWeight: 800, color: "#1e293b", marginBottom: 12 }}>Add people or groups</p>
            <div style={{ display: "flex", gap: 7, marginBottom: 18, flexWrap: "wrap" }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, height: 42, padding: "0 12px", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 11, minWidth: 140 }}>
                <Search size={13} style={{ color: "#94a3b8", flexShrink: 0 }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address…" style={{ flex: 1, fontSize: 13, color: "#0f172a", background: "transparent", border: "none", outline: "none", minWidth: 0 }} />
              </div>
              <button style={{ display: "flex", alignItems: "center", gap: 5, height: 42, padding: "0 12px", borderRadius: 11, border: "1.5px solid #e2e8f0", background: "white", fontSize: 13, fontWeight: 600, color: "#475569", cursor: "pointer", flexShrink: 0 }}>Editor <ChevronDown size={12} /></button>
              <button className="btn-primary" style={{ height: 42, padding: "0 16px", borderRadius: 11, fontSize: 13, boxShadow: "none", flexShrink: 0 }}>Send</button>
            </div>

            <p style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>People with access</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {people.map(p => (
                <div key={p.email} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{p.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#1e293b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</p>
                    <p style={{ fontSize: 11, color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.email}</p>
                  </div>
                  {p.role === "OWNER" ? (
                    <span style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase" as const, flexShrink: 0 }}>OWNER</span>
                  ) : (
                    <button style={{ display: "flex", alignItems: "center", gap: 4, height: 32, padding: "0 10px", borderRadius: 999, border: "1.5px solid #e2e8f0", background: "white", fontSize: 12, fontWeight: 600, color: "#475569", cursor: "pointer", flexShrink: 0 }}>{p.role} <ChevronDown size={11} /></button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Export */}
          <div className="share-modal-section">
            <p style={{ fontSize: 13, fontWeight: 800, color: "#1e293b", marginBottom: 3 }}>Export</p>
            <p style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12 }}>Download in various formats.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 16 }}>
              {formats.map(f => (
                <button key={f.id} onClick={() => setFmt(f.id)}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${fmt === f.id ? "#93c5fd" : "#f1f5f9"}`, background: fmt === f.id ? "#eff6ff" : "#f8fafc", cursor: "pointer", textAlign: "left", width: "100%", transition: "all 0.15s" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: f.iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{f.icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{f.label}</p>
                    <p style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>{f.desc}</p>
                  </div>
                  {fmt === f.id && <CheckCircle size={16} style={{ color: "#2563eb", flexShrink: 0 }} />}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid #f1f5f9", marginBottom: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>Include Comments</span>
              <button onClick={() => setComments(!comments)} style={{ position: "relative", width: 44, height: 24, borderRadius: 999, background: comments ? "#2563eb" : "#e2e8f0", border: "none", cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}>
                <span style={{ position: "absolute", top: 3, left: comments ? 22 : 3, width: 18, height: 18, borderRadius: "50%", background: "white", boxShadow: "0 1px 4px rgba(0,0,0,0.18)", transition: "left 0.2s" }} />
              </button>
            </div>
            <button className="btn-primary" style={{ width: "100%", height: 46, borderRadius: 999, fontSize: 13 }}>
              <Download size={16} /> Download Document
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
