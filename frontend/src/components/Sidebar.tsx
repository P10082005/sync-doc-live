import { NavLink, useNavigate } from "react-router-dom";
import { FileText, Folder, Star, Trash2, Users, History, Settings, Plus, ChevronDown, Activity, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const mainNav = [
  { to: "/documents", icon: FileText, label: "My Documents", badge: 8   },
  { to: "/folders",   icon: Folder,   label: "Folders",      badge: 6   },
  { to: "/starred",   icon: Star,     label: "Starred",      badge: 7   },
  { to: "/activity",  icon: Activity, label: "Activity",     badge: 3   },
  { to: "/trash",     icon: Trash2,   label: "Trash",        badge: 4   },
];

const adminNav = [
  { to: "/team",     icon: Users,    label: "Team Members"       },
  { to: "/history",  icon: History,  label: "Version History"    },
  { to: "/settings", icon: Settings, label: "Workspace Settings" },
];

interface SidebarProps { onClose?: () => void }

export default function Sidebar({ onClose }: SidebarProps) {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const bg    = isDark ? "var(--sidebar-bg)" : "white";
  const bd    = isDark ? "var(--border)"     : "#f1f5f9";
  const txt   = isDark ? "var(--text)"       : "#0f172a";
  const txt2  = isDark ? "var(--text2)"      : "#475569";
  const txt3  = isDark ? "var(--text3)"      : "#94a3b8";
  const hov   = isDark ? "var(--hover-bg)"   : "#f8fafc";
  const actBg = isDark ? "var(--primary-light)" : "#eff6ff";
  const actC  = isDark ? "#60a5fa"           : "#2563eb";

  const handleNav = (path: string) => { navigate(path); onClose?.(); };

  return (
    <aside style={{ width:240, height:"100vh", background:bg, borderRight:`1px solid ${bd}`, display:"flex", flexDirection:"column", flexShrink:0, overflowY:"auto", transition:"background 0.2s" }}>

      {/* Header */}
      <div style={{ padding:"16px 16px 14px", borderBottom:`1px solid ${bd}`, flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <button style={{ display:"flex", alignItems:"center", gap:12, flex:1, padding:"10px 12px", borderRadius:14, border:"none", background:"transparent", cursor:"pointer", transition:"background 0.15s", minWidth:0 }}
            onMouseEnter={e => e.currentTarget.style.background = hov}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div style={{ width:36, height:36, background:"linear-gradient(135deg, #2563eb, #4338ca)", borderRadius:10, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:13, fontWeight:800, boxShadow:"0 2px 8px rgba(37,99,235,0.30)" }}>EW</div>
            <div style={{ textAlign:"left", minWidth:0, flex:1 }}>
              <p style={{ fontSize:13, fontWeight:700, color:txt, lineHeight:1.3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>Enterprise</p>
              <p style={{ fontSize:10, color:txt3, textTransform:"uppercase", letterSpacing:"0.08em", marginTop:1 }}>Workspace</p>
            </div>
            <ChevronDown size={14} style={{ color:txt3, flexShrink:0 }}/>
          </button>
          {onClose && (
            <button onClick={onClose} aria-label="Close sidebar"
              style={{ width:34, height:34, borderRadius:10, border:"none", background: isDark ? "var(--surface2)" : "#f1f5f9", cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", color:txt2, marginLeft:6, transition:"background 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.background = isDark ? "var(--border)" : "#e2e8f0"}
              onMouseLeave={e => e.currentTarget.style.background = isDark ? "var(--surface2)" : "#f1f5f9"}
              className="sidebar-close-btn">
              <X size={16}/>
            </button>
          )}
        </div>
      </div>

      {/* New doc button */}
      <div style={{ padding:"12px 14px", flexShrink:0 }}>
        <button onClick={() => handleNav("/editor/new")} className="btn-primary btn-ripple"
          style={{ width:"100%", height:42, borderRadius:999, fontSize:13 }}>
          <Plus size={16} strokeWidth={2.5}/> New Document
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:"0 10px 16px", overflowY:"auto" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
          {mainNav.map(({ to, icon: Icon, label, badge }) => (
            <NavLink key={to} to={to} onClick={() => onClose?.()} style={{ textDecoration:"none" }}>
              {({ isActive }) => (
                <div style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px", borderRadius:12, fontSize:14, fontWeight: isActive ? 700 : 500, color: isActive ? actC : txt2, background: isActive ? actBg : "transparent", transition:"all 0.15s", cursor:"pointer", justifyContent:"space-between" }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = hov; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <Icon size={17} strokeWidth={isActive ? 2.5 : 1.8} style={{ color: isActive ? actC : txt3, flexShrink:0 }}/>
                    {label}
                  </div>
                  {badge && (
                    <span style={{ fontSize:10, fontWeight:800, background: isActive ? actC : isDark ? "var(--border)" : "#e2e8f0", color: isActive ? "white" : txt3, padding:"2px 7px", borderRadius:999, flexShrink:0 }}>
                      {badge}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          ))}
        </div>

        {/* Admin */}
        <div style={{ marginTop:24, marginBottom:8, padding:"0 14px" }}>
          <p style={{ fontSize:10, fontWeight:800, color:txt3, textTransform:"uppercase", letterSpacing:"0.1em" }}>Admin</p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
          {adminNav.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={() => onClose?.()} style={{ textDecoration:"none" }}>
              {({ isActive }) => (
                <div style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 14px", borderRadius:12, fontSize:14, fontWeight: isActive ? 700 : 500, color: isActive ? actC : txt2, background: isActive ? actBg : "transparent", transition:"all 0.15s", cursor:"pointer" }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = hov; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                  <Icon size={17} strokeWidth={isActive ? 2.5 : 1.8} style={{ color: isActive ? actC : txt3, flexShrink:0 }}/>
                  {label}
                </div>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User footer */}
      <div style={{ padding:"12px 16px", borderTop:`1px solid ${bd}`, flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg, #6366f1, #8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:12, fontWeight:800, flexShrink:0, boxShadow:"0 2px 6px rgba(99,102,241,0.30)" }}>AR</div>
          <div style={{ minWidth:0, flex:1 }}>
            <p style={{ fontSize:13, fontWeight:700, color:txt, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>Alex Rivera</p>
            <p style={{ fontSize:11, color:txt3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", marginTop:1 }}>alex@syncdoc.io</p>
          </div>
          <button onClick={() => handleNav("/settings")} aria-label="Settings"
            style={{ width:32, height:32, borderRadius:10, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:txt3, flexShrink:0, transition:"all 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.background = hov; e.currentTarget.style.color = txt2; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = txt3; }}>
            <Settings size={15}/>
          </button>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) { .sidebar-close-btn { display: none !important; } }
      `}</style>
    </aside>
  );
}
