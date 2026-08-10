import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, FileText, Star, ArrowRight, TrendingUp, Users, Eye, Plus, Search, Share2, Download } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { authApi, documentsApi, type DocumentRecord } from "../lib/api";

const bars = [
  { day: "Mon", h: 40 }, { day: "Tue", h: 65 }, { day: "Wed", h: 48 },
  { day: "Thu", h: 90 }, { day: "Fri", h: 52 }, { day: "Sat", h: 70 }, { day: "Sun", h: 44 },
];

const stats = [
  { label: "Total Docs",  value: "248",   sub: "+12 this week",   icon: FileText,   grad: "from-blue-500 to-blue-600",   color: "#3b82f6" },
  { label: "Members",     value: "24",    sub: "3 pending invite", icon: Users,      grad: "from-violet-500 to-violet-600",color: "#8b5cf6" },
  { label: "Views",       value: "1.2k",  sub: "+8% vs last week", icon: Eye,        grad: "from-emerald-500 to-emerald-600",color:"#10b981" },
  { label: "Storage",     value: "41 GB", sub: "82% of 50 GB",     icon: TrendingUp, grad: "from-orange-500 to-orange-600", color: "#f97316" },
];

const favs = [
  { title: "Q4 Growth Strategy",  updated: "2h ago",    iconBg: "#eff6ff", iconColor: "#3b82f6" },
  { title: "Hiring Roadmap 2024", updated: "Yesterday", iconBg: "#fff7ed", iconColor: "#f97316" },
];

const quickActions = [
  { label: "New Doc",   icon: Plus,     color: "#2563eb", bg: "#eff6ff",  action: "/editor/new" },
  { label: "Search",    icon: Search,   color: "#7c3aed", bg: "#f5f3ff",  action: "/search" },
  { label: "Share",     icon: Share2,   color: "#0891b2", bg: "#ecfeff",  action: "/share" },
  { label: "Import",    icon: Upload,   color: "#059669", bg: "#f0fdf4",  action: "/documents" },
  { label: "Download",  icon: Download, color: "#d97706", bg: "#fffbeb",  action: "/documents" },
];

function SkeletonCard() {
  return (
    <div style={{ background:"var(--surface,white)", borderRadius:16, border:"1px solid var(--border,#f1f5f9)", padding:"16px 18px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
        <div className="skeleton" style={{ width:80, height:12 }}/>
        <div className="skeleton" style={{ width:32, height:32, borderRadius:9 }}/>
      </div>
      <div className="skeleton" style={{ width:60, height:28, marginBottom:6 }}/>
      <div className="skeleton" style={{ width:100, height:10 }}/>
    </div>
  );
}

export default function DashboardPage() {
  const nav = useNavigate();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const currentUser = authApi.getCurrentUser() as { name?: string; email?: string } | null;

  const s  = isDark ? "var(--surface)"   : "white";
  const b  = isDark ? "var(--border)"    : "#f1f5f9";
  const t  = isDark ? "var(--text)"      : "#0f172a";
  const t2 = isDark ? "var(--text2)"     : "#475569";
  const t3 = isDark ? "var(--text3)"     : "#94a3b8";
  const hv = isDark ? "var(--hover-bg)"  : "#f8fafc";

  useEffect(() => {
    let active = true;
    const loadDocuments = async () => {
      const docs = await documentsApi.list();
      if (active) {
        setDocuments(docs);
        setLoading(false);
      }
    };

    void loadDocuments();
    return () => { active = false; };
  }, []);

  return (
    <div className="page-wrapper" style={{ maxWidth:1100, margin:"0 auto" }}>

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:t, letterSpacing:"-0.4px" }}>Welcome back, {currentUser?.name || "there"} 👋</h1>
          <p style={{ fontSize:13, color:t3, marginTop:4 }}>You have {documents.length || 4} documents ready for review.</p>
        </div>
        <div style={{ display:"flex", gap:8, flexShrink:0 }}>
          <button className="btn-secondary btn-ripple" style={{ height:40, borderRadius:999, fontSize:13, padding:"0 14px" }}>
            <Upload size={14}/> Import
          </button>
          <button className="btn-primary btn-ripple" onClick={() => nav("/editor/new")} style={{ height:40, borderRadius:999, fontSize:13, padding:"0 14px" }}>
            <Plus size={14}/> New Doc
          </button>
        </div>
      </div>

      <div style={{ background:"linear-gradient(135deg, rgba(37,99,235,0.95), rgba(67,56,202,0.95))", borderRadius:20, padding:"16px 18px", color:"white", marginBottom:16, boxShadow:"0 8px 24px rgba(37,99,235,0.25)" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:10, flexWrap:"wrap" }}>
          <div>
            <p style={{ fontSize:11, fontWeight:800, letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(219,234,254,0.82)" }}>Client demo mode</p>
            <p style={{ fontSize:14, fontWeight:700, marginTop:4 }}>This workspace is preloaded with sample documents and collaboration activity for your presentation.</p>
          </div>
          <div style={{ background:"rgba(255,255,255,0.16)", borderRadius:999, padding:"8px 12px", fontSize:12, fontWeight:700 }}>Signed in as {currentUser?.email || "demo@syncdoc.com"}</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display:"flex", gap:10, marginBottom:20, overflowX:"auto", paddingBottom:4, scrollbarWidth:"none" }}>
        {quickActions.map(q => (
          <button key={q.label} onClick={() => nav(q.action)}
            style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"14px 18px", background:s, borderRadius:16, border:`1px solid ${b}`, cursor:"pointer", flexShrink:0, transition:"all 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform="translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow="0 6px 20px rgba(0,0,0,0.1)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform="translateY(0)"; (e.currentTarget as HTMLButtonElement).style.boxShadow="0 1px 4px rgba(0,0,0,0.04)"; }}>
            <div style={{ width:40, height:40, borderRadius:12, background:q.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <q.icon size={18} style={{ color:q.color }}/>
            </div>
            <span style={{ fontSize:12, fontWeight:600, color:t2, whiteSpace:"nowrap" }}>{q.label}</span>
          </button>
        ))}
      </div>

      {/* Stats */}
      {loading ? (
        <div className="stats-grid"><SkeletonCard/><SkeletonCard/><SkeletonCard/><SkeletonCard/></div>
      ) : (
        <div className="stats-grid">
          {stats.map(({ label, value, sub, icon: Icon, grad, color }) => (
            <div key={label} style={{ background:s, borderRadius:18, border:`1px solid ${b}`, padding:"16px 18px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", transition:"all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow="0 6px 20px rgba(0,0,0,0.1)"; (e.currentTarget as HTMLDivElement).style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow="0 1px 4px rgba(0,0,0,0.04)"; (e.currentTarget as HTMLDivElement).style.transform="translateY(0)"; }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                <p style={{ fontSize:11, fontWeight:700, color:t3, textTransform:"uppercase", letterSpacing:"0.06em" }}>{label}</p>
                <div className={`bg-gradient-to-br ${grad}`} style={{ width:32, height:32, borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon size={15} style={{ color:"white" }}/>
                </div>
              </div>
              <p style={{ fontSize:26, fontWeight:900, color:t, letterSpacing:"-0.5px", lineHeight:1 }}>{value}</p>
              <p style={{ fontSize:11, color:t3, marginTop:5 }}>{sub}</p>
              {/* Mini progress bar */}
              <div style={{ height:3, background: isDark ? "var(--border)" : "#f1f5f9", borderRadius:999, marginTop:10, overflow:"hidden" }}>
                <div style={{ height:"100%", width: label==="Storage" ? "82%" : label==="Members" ? "60%" : "75%", background:color, borderRadius:999, transition:"width 1s ease" }}/>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main grid */}
      <div className="dashboard-main-grid">

        {/* Activity chart */}
        <div style={{ background:s, borderRadius:20, border:`1px solid ${b}`, padding:"20px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
            <div>
              <h2 style={{ fontSize:15, fontWeight:800, color:t }}>Document Activity</h2>
              <p style={{ fontSize:12, color:t3, marginTop:2 }}>248 edits this week</p>
            </div>
            <select style={{ fontSize:12, color:t2, border:`1.5px solid ${b}`, borderRadius:999, padding:"5px 12px", background:s, cursor:"pointer", outline:"none" }}>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>

          {/* Area chart simulation */}
          <div style={{ position:"relative", height:130 }}>
            <svg width="100%" height="100%" viewBox="0 0 280 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.02"/>
                </linearGradient>
              </defs>
              <path d="M0,60 C20,55 30,35 60,30 C80,25 90,45 120,20 C140,5 160,40 180,35 C200,30 220,50 240,40 C260,30 270,45 280,38" stroke="#2563eb" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <path d="M0,60 C20,55 30,35 60,30 C80,25 90,45 120,20 C140,5 160,40 180,35 C200,30 220,50 240,40 C260,30 270,45 280,38 L280,100 L0,100 Z" fill="url(#chartGrad)"/>
              {/* Data points */}
              {[[0,60],[60,30],[120,20],[180,35],[240,40],[280,38]].map(([x,y],i) => (
                <circle key={i} cx={x} cy={y} r="3.5" fill="white" stroke="#2563eb" strokeWidth="2"/>
              ))}
            </svg>
          </div>

          <div style={{ display:"flex", gap:4, marginTop:8 }}>
            {bars.map(({ day, h }) => (
              <div key={day} style={{ flex:1, textAlign:"center" }}>
                <span style={{ fontSize:10, color: h===90 ? "#2563eb" : t3, fontWeight: h===90 ? 800 : 500 }}>{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Side cards */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

          {/* Pro tip */}
          <div style={{ background:"linear-gradient(135deg, #1e3a8a, #2563eb, #4338ca)", borderRadius:20, padding:"18px 16px", color:"white", boxShadow:"0 6px 24px rgba(37,99,235,0.30)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8 }}>
              <Star size={13} style={{ color:"#fbbf24", fill:"#fbbf24" }}/>
              <span style={{ fontSize:10, fontWeight:800, color:"rgba(219,234,254,0.8)", letterSpacing:"0.08em", textTransform:"uppercase" }}>Pro Tip</span>
            </div>
            <p style={{ fontSize:14, fontWeight:800, marginBottom:5 }}>Keyboard shortcuts</p>
            <p style={{ fontSize:12, color:"rgba(219,234,254,0.8)", lineHeight:1.6, marginBottom:14 }}>
              Press <kbd style={{ background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", borderRadius:6, padding:"1px 6px", fontFamily:"monospace", fontSize:11 }}>⌘K</kbd> to jump between docs.
            </p>
            <button className="btn-ripple" style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.25)", color:"white", fontSize:12, fontWeight:700, padding:"7px 14px", borderRadius:999, cursor:"pointer" }}>
              Learn Shortcuts →
            </button>
          </div>

          {/* Favorites */}
          <div style={{ background:s, borderRadius:20, border:`1px solid ${b}`, padding:"16px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
              <h3 style={{ fontSize:14, fontWeight:800, color:t }}>Favorites</h3>
              <Star size={14} style={{ color:"#fbbf24", fill:"#fbbf24" }}/>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
              {favs.map(f => (
                <button key={f.title} onClick={() => nav("/editor/1")}
                  style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 8px", borderRadius:10, border:"none", background:"transparent", cursor:"pointer", transition:"background 0.15s", textAlign:"left", width:"100%" }}
                  onMouseEnter={e => e.currentTarget.style.background = hv}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <div style={{ width:32, height:32, borderRadius:9, background:f.iconBg, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", color:f.iconColor }}>
                    <FileText size={14}/>
                  </div>
                  <div style={{ minWidth:0 }}>
                    <p style={{ fontSize:12, fontWeight:600, color:t, lineHeight:1.3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{f.title}</p>
                    <p style={{ fontSize:11, color:t3, marginTop:1 }}>{f.updated}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent docs */}
      <div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
          <h2 style={{ fontSize:15, fontWeight:800, color:t }}>Recent Documents</h2>
          <button onClick={() => nav("/documents")}
            style={{ display:"flex", alignItems:"center", gap:4, fontSize:13, fontWeight:700, color:"#2563eb", background:"none", border:"none", cursor:"pointer" }}>
            View All <ArrowRight size={13}/>
          </button>
        </div>
        <div className="recent-docs-grid">
          {loading ? [1,2,3,4].map(i => (
            <div key={i} style={{ background:s, borderRadius:16, border:`1px solid ${b}`, padding:14 }}>
              <div className="skeleton" style={{ width:38, height:38, borderRadius:10, marginBottom:10 }}/>
              <div className="skeleton" style={{ width:"80%", height:13, marginBottom:6 }}/>
              <div className="skeleton" style={{ width:"50%", height:10 }}/>
            </div>
          )) : documents.slice(0, 4).map((doc) => (
            <button key={doc._id} onClick={() => nav(`/editor/${doc._id}`)}
              style={{ background:s, borderRadius:16, border:`1.5px solid ${b}`, padding:"14px", textAlign:"left", cursor:"pointer", width:"100%", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", transition:"all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.10)"; e.currentTarget.style.borderColor="#dbeafe"; e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor=b; e.currentTarget.style.transform="translateY(0)"; }}>
              <div style={{ width:38, height:38, borderRadius:10, background:"#eff6ff", color:"#3b82f6", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:10 }}>
                <FileText size={16}/>
              </div>
              <p style={{ fontSize:13, fontWeight:700, color:t, marginBottom:4, lineHeight:1.3 }}>{doc.title}</p>
              <p style={{ fontSize:11, color:t3 }}>Updated {new Date(doc.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
