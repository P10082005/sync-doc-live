import { Search, Bell, Settings, Menu, Moon, Sun, LogOut } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useNotif } from "../context/NotifContext";
import { authApi } from "../lib/api";

interface TopBarProps { onMenuClick?: () => void }

const breadcrumbMap: Record<string, string[]> = {
  "/dashboard":     ["Dashboard"],
  "/documents":     ["Dashboard", "Documents"],
  "/folders":       ["Dashboard", "Folders"],
  "/starred":       ["Dashboard", "Starred"],
  "/trash":         ["Dashboard", "Trash"],
  "/team":          ["Dashboard", "Team"],
  "/settings":      ["Dashboard", "Settings"],
  "/search":        ["Dashboard", "Search"],
  "/activity":      ["Dashboard", "Activity"],
  "/notifications": ["Dashboard", "Notifications"],
  "/history":       ["Dashboard", "Version History"],
};

export default function TopBar({ onMenuClick }: TopBarProps) {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { isDark, toggle } = useTheme();
  const { unread, markAllRead } = useNotif();
  const currentUser = authApi.getCurrentUser() as { name?: string; email?: string } | null;
  const initials = currentUser?.name ? currentUser.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() : "U";

  const crumbs = breadcrumbMap[location.pathname] ||
    (location.pathname.startsWith("/editor") ? ["Dashboard", "Documents", "Editor"] : ["Dashboard"]);

  const bg   = isDark ? "var(--topbar-bg)" : "white";
  const bd   = isDark ? "var(--border)"    : "#f1f5f9";
  const txt  = isDark ? "var(--text)"      : "#0f172a";
  const txt3 = isDark ? "var(--text3)"     : "#94a3b8";
  const ico  = isDark ? "var(--text2)"     : "#475569";
  const hov  = isDark ? "var(--hover-bg)"  : "#f8fafc";
  const inp  = isDark ? "var(--input-bg)"  : "#f8fafc";
  const inpB = isDark ? "var(--border2)"   : "#e2e8f0";

  const iconBtn = (label: string, onClick: () => void, children: React.ReactNode) => (
    <button onClick={onClick} aria-label={label}
      style={{ width:40, height:40, borderRadius:12, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:ico, transition:"background 0.15s" }}
      onMouseEnter={e => e.currentTarget.style.background = hov}
      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
      {children}
    </button>
  );

  return (
    <header style={{ height:64, background:bg, borderBottom:`1px solid ${bd}`, display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 16px", flexShrink:0, boxShadow:`0 1px 0 ${bd}` }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>

        {/* Hamburger */}
        <button onClick={onMenuClick} aria-label="Open menu"
          style={{ width:40, height:40, borderRadius:12, border:"none", background:"transparent", cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", color:ico, transition:"background 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.background = hov}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          className="mobile-menu-btn">
          <Menu size={20}/>
        </button>

        {/* Logo */}
        <button onClick={() => navigate("/dashboard")} style={{ display:"flex", alignItems:"center", gap:8, background:"none", border:"none", cursor:"pointer", flexShrink:0 }}>
          <div style={{ width:32, height:32, background:"linear-gradient(135deg, #2563eb, #4338ca)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 8px rgba(37,99,235,0.30)" }}>
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="2" width="10" height="13" rx="2" stroke="white" strokeWidth="2.5"/>
              <path d="M8 15v2.5h7a2 2 0 002-2V7" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontSize:16, fontWeight:800, color:txt, letterSpacing:"-0.3px" }} className="logo-text">SyncDoc</span>
        </button>

        {/* Breadcrumbs — desktop */}
        <div style={{ display:"flex", alignItems:"center", gap:4 }} className="breadcrumbs">
          {crumbs.map((c, i) => (
            <span key={c} style={{ display:"flex", alignItems:"center", gap:4 }}>
              {i > 0 && <span style={{ color:txt3, fontSize:13 }}>/</span>}
              <span style={{ fontSize:13, color: i === crumbs.length-1 ? txt : txt3, fontWeight: i === crumbs.length-1 ? 700 : 400 }}>{c}</span>
            </span>
          ))}
        </div>

        <div style={{ width:1, height:24, background:bd, flexShrink:0 }} className="topbar-divider"/>

        {/* Search */}
        <button onClick={() => navigate("/search")}
          style={{ display:"flex", alignItems:"center", gap:10, flex:1, height:40, background:inp, border:`1.5px solid ${inpB}`, borderRadius:999, padding:"0 14px", cursor:"pointer", transition:"all 0.15s", textAlign:"left", minWidth:0 }}
          onMouseEnter={e => { e.currentTarget.style.background = hov; e.currentTarget.style.borderColor = isDark ? "var(--border2)" : "#cbd5e1"; }}
          onMouseLeave={e => { e.currentTarget.style.background = inp; e.currentTarget.style.borderColor = inpB; }}>
          <Search size={15} style={{ color:txt3, flexShrink:0 }}/>
          <span style={{ fontSize:14, color:txt3, flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }} className="search-placeholder">Search documents, folders…</span>
          <kbd style={{ fontSize:11, color:txt3, background:isDark?"var(--surface2)":"white", border:`1px solid ${inpB}`, borderRadius:6, padding:"2px 7px", fontFamily:"monospace", flexShrink:0, lineHeight:1.6 }} className="search-kbd">⌘K</kbd>
        </button>

        {/* Right actions */}
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:2, flexShrink:0 }}>

          {/* Dark mode toggle */}
          {iconBtn(isDark ? "Light mode" : "Dark mode", toggle,
            isDark ? <Sun size={18} strokeWidth={1.8}/> : <Moon size={18} strokeWidth={1.8}/>
          )}

          {/* Notifications */}
          <button onClick={() => { navigate("/notifications"); markAllRead(); }} aria-label="Notifications"
            style={{ position:"relative", width:40, height:40, borderRadius:12, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:ico, transition:"background 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.background = hov}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <Bell size={18} strokeWidth={1.8}/>
            {unread > 0 && (
              <span style={{ position:"absolute", top:7, right:7, minWidth:16, height:16, background:"#ef4444", borderRadius:999, border:`2px solid ${bg}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:"white", padding:"0 3px" }}>
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </button>

          {iconBtn("Settings", () => navigate("/settings"), <Settings size={18} strokeWidth={1.8}/>)}

          <button aria-label="Sign out"
            onClick={() => {
              authApi.logout();
              navigate("/login");
            }}
            style={{ width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg, #6366f1, #8b5cf6)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:13, fontWeight:800, boxShadow:"0 2px 6px rgba(99,102,241,0.30)", marginLeft:4, transition:"box-shadow 0.15s" }}>
            {initials}
          </button>

          <button onClick={() => {
            authApi.logout();
            navigate("/login");
          }} aria-label="Log out"
            style={{ width:40, height:40, borderRadius:12, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:ico, transition:"background 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.background = hov}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <LogOut size={18} strokeWidth={1.8}/>
          </button>
        </div>
      </div>

      <style>{`
        .mobile-menu-btn { display: flex; }
        .breadcrumbs { display: none; }
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
          .breadcrumbs { display: flex; }
        }
        @media (max-width: 480px) {
          .search-kbd, .search-placeholder, .topbar-divider { display: none; }
          .logo-text { display: none; }
        }
      `}</style>
    </header>
  );
}
