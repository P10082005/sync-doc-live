import { useNavigate } from "react-router-dom";
import { Star, MoreHorizontal, FileText, Video, Table, Image, Filter } from "lucide-react";
import { useState } from "react";

const starred = [
  { id: 1, title: "2024 Strategic Product Roadmap", tag: "STRATEGY", tagBg: "#eff6ff", tagColor: "#2563eb", updated: "2h ago", type: "featured", avatars: ["#818cf8","#f472b6","#2dd4bf"], extra: 4 },
  { id: 2, title: "Q4 Brand Guidelines.pdf",         category: "Brand Identity", size: "12.4 MB", date: "Jul 14, 2024", type: "pdf" },
  { id: 3, title: "Financial Projections FY25",       category: "Spreadsheet",   size: "842 KB",  date: "Yesterday",   type: "sheet" },
  { id: 4, title: "User Interview Notes",             category: "Research",      size: "45 KB",   date: "3 days ago",  type: "doc" },
  { id: 5, title: "Product Teaser v2.mp4",            category: "Video",         size: "128 MB",  date: "Jul 10, 2023",type: "video" },
  { id: 6, title: "Legal Contract — Final",           category: "Legal",         size: "4.2 MB",  date: "1 week ago",  type: "pdf" },
  { id: 7, title: "Star more documents", type: "placeholder" },
];

const iconMap: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  doc:   { bg: "#eff6ff", color: "#3b82f6", icon: <FileText size={20} /> },
  sheet: { bg: "#f0fdf4", color: "#22c55e", icon: <Table    size={20} /> },
  video: { bg: "#f5f3ff", color: "#7c3aed", icon: <Video    size={20} /> },
  pdf:   { bg: "#fef2f2", color: "#ef4444", icon: <FileText size={20} /> },
  image: { bg: "#fdf4ff", color: "#a855f7", icon: <Image    size={20} /> },
};

export default function StarredPage() {
  const nav = useNavigate();
  void useState;

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Starred Documents</h1>
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>Access your most important bookmarked files.</p>
        </div>
        <div style={{ display: "flex", gap: 7, alignSelf: "flex-start" }}>
          <button className="btn-secondary" style={{ height: 38, borderRadius: 999, fontSize: 13, padding: "0 14px" }}><Filter size={13} /> Filter</button>
          <button className="btn-secondary" style={{ height: 38, borderRadius: 999, fontSize: 13, padding: "0 14px" }}>Sort: Recent</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
        {starred.map(doc => {

          if (doc.type === "featured") return (
            <div key={doc.id} onClick={() => nav("/editor/1")}
              style={{ background: "white", borderRadius: 18, border: "1.5px solid #f1f5f9", overflow: "hidden", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.09)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; }}>
              <div style={{ position: "relative", height: 120, background: "linear-gradient(135deg, #eff6ff, #e0e7ff)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
                <Star size={16} style={{ position: "absolute", top: 10, right: 10, color: "#fbbf24", fill: "#fbbf24" }} />
                <div style={{ width: "100%", background: "white", borderRadius: 10, padding: "8px 10px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
                  <p style={{ fontSize: 10, fontWeight: 800, color: "#64748b", marginBottom: 6 }}>2024 Strategic Roadmap</p>
                  {[80,55,35,65].map((w,i) => <div key={i} style={{ height: 3, background: "#dbeafe", borderRadius: 99, marginBottom: 3, width: `${w}%` }} />)}
                </div>
              </div>
              <div style={{ padding: "10px 12px" }}>
                {doc.tag && <span style={{ fontSize: 9, fontWeight: 800, background: doc.tagBg, color: doc.tagColor, padding: "2px 7px", borderRadius: 999, textTransform: "uppercase" as const, display: "inline-block", marginBottom: 5 }}>{doc.tag}</span>}
                <p style={{ fontSize: 12, fontWeight: 700, color: "#1e293b", marginBottom: 6 }}>{doc.title}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex" }}>
                    {doc.avatars?.map((c,i) => <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: c, border: "2px solid white", marginLeft: i>0 ? -4 : 0 }} />)}
                    {doc.extra && <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#e2e8f0", border: "2px solid white", marginLeft: -4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7, fontWeight: 800, color: "#64748b" }}>+{doc.extra}</div>}
                  </div>
                  <span style={{ fontSize: 10, color: "#94a3b8" }}>{doc.updated}</span>
                </div>
              </div>
            </div>
          );

          if (doc.type === "placeholder") return (
            <div key={doc.id} style={{ background: "#f8fafc", borderRadius: 18, border: "2px dashed #e2e8f0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 180, padding: 16, textAlign: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
                <Star size={16} style={{ color: "#94a3b8" }} />
              </div>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 3 }}>{doc.title}</p>
              <p style={{ fontSize: 11, color: "#94a3b8" }}>Keep priorities within reach by starring files.</p>
            </div>
          );

          const s = iconMap[doc.type!] || iconMap.doc;
          return (
            <div key={doc.id} onClick={() => nav("/editor/1")}
              style={{ background: "white", borderRadius: 18, border: "1.5px solid #f1f5f9", padding: "16px", cursor: "pointer", position: "relative", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.09)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; }}>
              <Star size={13} style={{ position: "absolute", top: 12, right: 12, color: "#fbbf24", fill: "#fbbf24" }} />
              <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, color: s.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>{s.icon}</div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", marginBottom: 3, lineHeight: 1.3, paddingRight: 18 }}>{doc.title}</p>
              <p style={{ fontSize: 12, color: "#64748b" }}>{doc.category}</p>
              {doc.size && <p style={{ fontSize: 11, color: "#94a3b8" }}>{doc.size}</p>}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>{doc.date}</span>
                <button onClick={e => e.stopPropagation()} style={{ background: "none", border: "none", cursor: "pointer", color: "#cbd5e1" }}><MoreHorizontal size={13} /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
