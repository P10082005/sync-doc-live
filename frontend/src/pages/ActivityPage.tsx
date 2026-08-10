import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare, CheckCircle, FileText, Reply,
  CornerDownRight, Filter, Bell, Clock, Users,
  TrendingUp, AlertCircle, X
} from "lucide-react";

type Comment = {
  id: number; user: string; initials: string; color: string;
  time: string; doc: string; text: string; error: boolean; resolved: boolean; replies: ReplyItem[];
};
type ReplyItem = { user: string; initials: string; color: string; time: string; text: string };

const initial: Comment[] = [
  {
    id: 1, user: "Alex Rivera", initials: "AR", color: "#f59e0b", time: "2 hours ago",
    doc: "Q4 Revenue Projection v2",
    text: '"Can we double-check the @marketing budget allocation for September? It seems slightly higher than the agreed-upon cap in our last sync."',
    error: false, resolved: false, replies: [],
  },
  {
    id: 2, user: "Sarah Chen", initials: "SC", color: "#ec4899", time: "5 hours ago",
    doc: "Project Atlas Onboarding",
    text: '"Wait, I thought we were skipping the second phase of testing? @team please confirm if this timeline is still accurate."',
    error: true, resolved: false, replies: [
      { user: "Jordan", initials: "JO", color: "#14b8a6", time: "4 hours ago", text: "Confirmed — phase 2 is still on schedule. Will update the doc." },
    ],
  },
  {
    id: 3, user: "Jordan Smyth", initials: "JS", color: "#14b8a6", time: "Yesterday",
    doc: "Brand Identity Guidelines",
    text: '"Excellent work on the identity system update. Can we also include the 12-grid variations for the next review section?"',
    error: false, resolved: true, replies: [],
  },
  {
    id: 4, user: "Marcus Thorne", initials: "MT", color: "#6366f1", time: "2 days ago",
    doc: "Engineering Architecture v3",
    text: '"The microservices diagram needs to be updated to reflect the new API gateway changes discussed in the last sprint."',
    error: true, resolved: false, replies: [],
  },
];

const stats = [
  { label: "Unresolved", value: "12", color: "#f97316", bg: "#fff7ed", icon: AlertCircle },
  { label: "Mentions",   value: "04", color: "#2563eb", bg: "#eff6ff", icon: Bell },
  { label: "Total Docs", value: "87", color: "#0f172a", bg: "#f8fafc", icon: FileText },
  { label: "Resolved",   value: "156",color: "#22c55e", bg: "#f0fdf4", icon: CheckCircle },
];

const activeDocs = [
  { name: "Marketing Q4 Plan",    time: "Active now",   dot: "#22c55e" },
  { name: "Hiring Guidelines",    time: "2 hours ago",  dot: "#f59e0b" },
  { name: "Sprint 24 Retro",      time: "Yesterday",    dot: "#94a3b8" },
  { name: "Product Roadmap 2025", time: "3 days ago",   dot: "#94a3b8" },
];

const tabs = ["All Activity", "Unresolved", "Mentions", "Resolved"];

export default function ActivityPage() {
  const nav = useNavigate();
  const [tab, setTab]       = useState("All Activity");
  const [comments, setComments] = useState<Comment[]>(initial);
  const [replyInputs, setReplyInputs] = useState<Record<number, string>>({});
  const [openReply, setOpenReply]     = useState<number | null>(null);
  const [toast, setToast]   = useState("");

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const handleResolve = (id: number) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, resolved: true, error: false } : c));
    showToast("Comment marked as resolved ✓");
  };

  const handleDelete = (id: number) => {
    setComments(prev => prev.filter(c => c.id !== id));
    showToast("Comment deleted.");
  };

  const handleReply = (id: number) => {
    const text = replyInputs[id]?.trim();
    if (!text) return;
    const newReply: ReplyItem = { user: "You", initials: "YO", color: "#2563eb", time: "Just now", text };
    setComments(prev => prev.map(c => c.id === id ? { ...c, replies: [...c.replies, newReply] } : c));
    setReplyInputs(prev => ({ ...prev, [id]: "" }));
    setOpenReply(null);
    showToast("Reply added!");
  };

  const filtered = comments.filter(c => {
    if (tab === "Unresolved") return !c.resolved;
    if (tab === "Resolved")   return c.resolved;
    if (tab === "Mentions")   return c.text.includes("@");
    return true;
  });

  return (
    <div className="page-wrapper">

      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:200, background:"#0f172a", color:"white", padding:"12px 20px", borderRadius:12, fontSize:13, fontWeight:600, display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 24px rgba(0,0,0,0.2)" }}>
          <CheckCircle size={15} style={{ color:"#4ade80" }}/> {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom:20 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
          <div style={{ width:26, height:26, background:"#eff6ff", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <MessageSquare size={13} style={{ color:"#2563eb" }}/>
          </div>
          <span style={{ fontSize:11, fontWeight:800, color:"#2563eb", textTransform:"uppercase", letterSpacing:"0.1em" }}>Collaboration Hub</span>
        </div>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
          <div>
            <h1 style={{ fontSize:22, fontWeight:800, color:"#0f172a", letterSpacing:"-0.4px" }}>Comments &amp; Activity</h1>
            <p style={{ fontSize:13, color:"#64748b", marginTop:3 }}>Track all document discussions and pending actions in one place.</p>
          </div>
          <button className="btn-secondary" style={{ height:38, borderRadius:999, fontSize:13, padding:"0 16px" }}>
            <Filter size={13}/> Filter
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(140px,1fr))", gap:10, marginBottom:20 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background:"white", borderRadius:14, border:"1.5px solid #f1f5f9", padding:"14px 16px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
              <div style={{ width:32, height:32, borderRadius:9, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <s.icon size={15} style={{ color:s.color }}/>
              </div>
            </div>
            <p style={{ fontSize:24, fontWeight:900, color:s.color, lineHeight:1 }}>{s.value}</p>
            <p style={{ fontSize:11, color:"#94a3b8", marginTop:3, fontWeight:600 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="content-sidebar-layout">

        {/* Main feed */}
        <div style={{ flex:1, minWidth:0 }}>

          {/* Tabs */}
          <div className="activity-tabs">
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ height:34, padding:"0 16px", borderRadius:999, whiteSpace:"nowrap", fontSize:13, fontWeight:700, border:"none", cursor:"pointer", flexShrink:0, background: tab===t ? "#2563eb" : "transparent", color: tab===t ? "white" : "#64748b", boxShadow: tab===t ? "0 3px 10px rgba(37,99,235,0.25)" : "none", transition:"all 0.15s" }}>
                {t}
                {t==="Unresolved" && <span style={{ marginLeft:5, fontSize:10, background: tab===t ? "rgba(255,255,255,0.25)" : "#f1f5f9", color: tab===t ? "white" : "#64748b", padding:"1px 6px", borderRadius:999 }}>{comments.filter(c=>!c.resolved).length}</span>}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", padding:"48px 20px", textAlign:"center" }}>
              <div style={{ width:48, height:48, background:"#f1f5f9", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
                <MessageSquare size={22} style={{ color:"#94a3b8" }}/>
              </div>
              <p style={{ fontSize:15, fontWeight:700, color:"#1e293b" }}>No activity here</p>
              <p style={{ fontSize:13, color:"#94a3b8", marginTop:4 }}>No comments match this filter.</p>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {filtered.map(c => (
                <div key={c.id} style={{ background:"white", borderRadius:18, border:`1.5px solid ${c.error && !c.resolved ? "#fecaca" : c.resolved ? "#dcfce7" : "#f1f5f9"}`, padding:"18px 18px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", transition:"all 0.2s" }}>

                  {/* Top row */}
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                    <div style={{ width:38, height:38, borderRadius:"50%", background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:13, fontWeight:800, flexShrink:0, boxShadow:`0 2px 6px ${c.color}55` }}>
                      {c.initials}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                        <span style={{ fontSize:14, fontWeight:700, color:"#1e293b" }}>{c.user}</span>
                        <span style={{ fontSize:11, color:"#94a3b8" }}>· {c.time}</span>
                        {c.resolved && <span style={{ fontSize:10, fontWeight:800, background:"#dcfce7", color:"#16a34a", padding:"2px 8px", borderRadius:999 }}>Resolved</span>}
                        {c.error && !c.resolved && <span style={{ fontSize:10, fontWeight:800, background:"#fef2f2", color:"#ef4444", padding:"2px 8px", borderRadius:999 }}>Needs Attention</span>}
                      </div>
                      <button onClick={() => nav("/editor/1")} style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, color:"#2563eb", background:"none", border:"none", cursor:"pointer", padding:0, marginTop:2, fontWeight:600 }}>
                        <FileText size={10}/> {c.doc}
                      </button>
                    </div>
                    {/* Delete X */}
                    <button onClick={() => handleDelete(c.id)} title="Delete"
                      style={{ width:26, height:26, borderRadius:7, border:"none", background:"#f1f5f9", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#94a3b8", flexShrink:0, transition:"all 0.15s" }}
                      onMouseEnter={e => { e.currentTarget.style.background="#fef2f2"; e.currentTarget.style.color="#ef4444"; }}
                      onMouseLeave={e => { e.currentTarget.style.background="#f1f5f9"; e.currentTarget.style.color="#94a3b8"; }}>
                      <X size={13}/>
                    </button>
                  </div>

                  {/* Comment text */}
                  <p style={{ fontSize:13, color:"#374151", lineHeight:1.7, marginBottom:12, paddingLeft:48 }}>{c.text}</p>

                  {/* Replies */}
                  {c.replies.length > 0 && (
                    <div style={{ paddingLeft:48, marginBottom:10, display:"flex", flexDirection:"column", gap:8 }}>
                      {c.replies.map((r, i) => (
                        <div key={i} style={{ display:"flex", gap:8, background:"#f8fafc", borderRadius:10, padding:"10px 12px" }}>
                          <div style={{ width:24, height:24, borderRadius:"50%", background:r.color, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:9, fontWeight:800, flexShrink:0 }}>{r.initials}</div>
                          <div>
                            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                              <span style={{ fontSize:12, fontWeight:700, color:"#1e293b" }}>{r.user}</span>
                              <span style={{ fontSize:11, color:"#94a3b8" }}>{r.time}</span>
                            </div>
                            <p style={{ fontSize:12, color:"#475569", lineHeight:1.6 }}>{r.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply input */}
                  {openReply === c.id && !c.resolved && (
                    <div style={{ paddingLeft:48, marginBottom:10 }}>
                      <div style={{ display:"flex", gap:8 }}>
                        <input
                          autoFocus
                          value={replyInputs[c.id] || ""}
                          onChange={e => setReplyInputs(prev => ({ ...prev, [c.id]: e.target.value }))}
                          onKeyDown={e => { if (e.key === "Enter") handleReply(c.id); if (e.key === "Escape") setOpenReply(null); }}
                          placeholder="Write a reply… (Enter to send)"
                          style={{ flex:1, height:36, padding:"0 12px", border:"1.5px solid #bfdbfe", borderRadius:999, fontSize:12, outline:"none", color:"#1e293b", background:"white" }}
                        />
                        <button onClick={() => handleReply(c.id)} style={{ height:36, padding:"0 14px", borderRadius:999, border:"none", background:"#2563eb", color:"white", fontSize:12, fontWeight:700, cursor:"pointer" }}>Send</button>
                        <button onClick={() => setOpenReply(null)} style={{ height:36, padding:"0 12px", borderRadius:999, border:"1.5px solid #e2e8f0", background:"white", color:"#64748b", fontSize:12, cursor:"pointer" }}>Cancel</button>
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  {!c.resolved && (
                    <div style={{ display:"flex", gap:7, paddingLeft:48, flexWrap:"wrap" }}>
                      <button onClick={() => setOpenReply(openReply === c.id ? null : c.id)}
                        style={{ display:"flex", alignItems:"center", gap:5, height:32, padding:"0 14px", borderRadius:999, border:"1.5px solid #e2e8f0", background:"white", fontSize:12, fontWeight:700, color:"#475569", cursor:"pointer", transition:"all 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.background="#f8fafc"; e.currentTarget.style.borderColor="#cbd5e1"; }}
                        onMouseLeave={e => { e.currentTarget.style.background="white"; e.currentTarget.style.borderColor="#e2e8f0"; }}>
                        <Reply size={12} style={{ color:"#64748b" }}/> Reply
                      </button>
                      <button onClick={() => handleResolve(c.id)}
                        style={{ display:"flex", alignItems:"center", gap:5, height:32, padding:"0 14px", borderRadius:999, border:"1.5px solid #bbf7d0", background:"#f0fdf4", fontSize:12, fontWeight:700, color:"#16a34a", cursor:"pointer", transition:"all 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.background="#dcfce7"; }}
                        onMouseLeave={e => { e.currentTarget.style.background="#f0fdf4"; }}>
                        <CheckCircle size={12}/> Resolve
                      </button>
                      <button onClick={() => nav("/editor/1")}
                        style={{ display:"flex", alignItems:"center", gap:5, height:32, padding:"0 14px", borderRadius:999, border:"1.5px solid #e0e7ff", background:"#eff6ff", fontSize:12, fontWeight:700, color:"#2563eb", cursor:"pointer", transition:"all 0.15s" }}
                        onMouseEnter={e => { e.currentTarget.style.background="#dbeafe"; }}
                        onMouseLeave={e => { e.currentTarget.style.background="#eff6ff"; }}>
                        <CornerDownRight size={12}/> Open Doc
                      </button>
                    </div>
                  )}

                  {/* Re-open if resolved */}
                  {c.resolved && (
                    <div style={{ paddingLeft:48 }}>
                      <button onClick={() => setComments(prev => prev.map(x => x.id===c.id ? {...x, resolved:false} : x))}
                        style={{ fontSize:12, fontWeight:700, color:"#64748b", background:"none", border:"none", cursor:"pointer" }}>
                        Re-open discussion
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="sidebar-col" style={{ display:"flex", flexDirection:"column", gap:12 }}>

          {/* Summary stats */}
          <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", padding:16, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:14 }}>
              <TrendingUp size={14} style={{ color:"#2563eb" }}/>
              <p style={{ fontSize:12, fontWeight:800, color:"#0f172a" }}>Workspace Summary</p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {[
                { label:"Open Threads",  value: comments.filter(c=>!c.resolved).length, color:"#f97316" },
                { label:"Resolved",      value: comments.filter(c=>c.resolved).length,  color:"#22c55e" },
                { label:"With Mentions", value: comments.filter(c=>c.text.includes("@")).length, color:"#2563eb" },
              ].map(s => (
                <div key={s.label} style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:12, color:"#64748b" }}>{s.label}</span>
                  <span style={{ fontSize:14, fontWeight:800, color:s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active discussions */}
          <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", padding:16, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:12 }}>
              <Users size={14} style={{ color:"#2563eb" }}/>
              <p style={{ fontSize:12, fontWeight:800, color:"#0f172a" }}>Active Discussions</p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
              {activeDocs.map(d => (
                <button key={d.name} onClick={() => nav("/editor/1")}
                  style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 8px", borderRadius:10, border:"none", background:"transparent", cursor:"pointer", textAlign:"left", width:"100%", transition:"background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background="#f8fafc"}
                  onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:d.dot, flexShrink:0 }}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:12, color:"#475569", fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.name}</p>
                    <p style={{ fontSize:10, color:"#94a3b8", marginTop:1 }}>{d.time}</p>
                  </div>
                </button>
              ))}
            </div>
            <button onClick={() => nav("/documents")} style={{ fontSize:12, fontWeight:700, color:"#2563eb", background:"none", border:"none", cursor:"pointer", marginTop:8 }}>
              View all documents →
            </button>
          </div>

          {/* Recent activity timeline */}
          <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", padding:16, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:12 }}>
              <Clock size={14} style={{ color:"#2563eb" }}/>
              <p style={{ fontSize:12, fontWeight:800, color:"#0f172a" }}>Recent Activity</p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {[
                { user:"Alex Reed",   action:"edited a document",   time:"2 min ago",  dot:"#3b82f6" },
                { user:"Sarah Blake", action:"left a comment",       time:"15 min ago", dot:"#ec4899" },
                { user:"Jordan",      action:"joined the workspace", time:"1 hour ago", dot:"#22c55e" },
                { user:"Marcus",      action:"resolved a thread",    time:"2 hours ago",dot:"#94a3b8" },
              ].map((a, i) => (
                <div key={i} style={{ display:"flex", gap:10 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:a.dot, flexShrink:0, marginTop:5 }}/>
                  <div>
                    <p style={{ fontSize:12, color:"#374151" }}><span style={{ fontWeight:700 }}>{a.user}</span> {a.action}</p>
                    <p style={{ fontSize:11, color:"#94a3b8", marginTop:1 }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
