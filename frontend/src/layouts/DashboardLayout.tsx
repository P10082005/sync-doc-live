import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import { useTheme } from "../context/ThemeContext";
import { Home, Search, Plus, Bell, FileText } from "lucide-react";
import { useNotif } from "../context/NotifContext";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pageKey, setPageKey] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { unread } = useNotif();

  useEffect(() => {
    setSidebarOpen(false);
    setPageKey(k => k + 1);
  }, [location.pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = (e: MediaQueryListEvent) => { if (e.matches) setSidebarOpen(false); };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sidebarOpen]);

  const bg = isDark ? "var(--bg)" : "#f4f6fb";
  const navBg = isDark ? "var(--surface)" : "white";
  const navBd = isDark ? "var(--border)" : "#f1f5f9";

  const bottomNavItems = [
    { icon: Home,     label: "Home",   path: "/dashboard" },
    { icon: Search,   label: "Search", path: "/search" },
    { icon: Plus,     label: "New",    path: "/editor/new", special: true },
    { icon: Bell,     label: "Notifs", path: "/notifications", badge: unread },
    { icon: FileText, label: "Docs",   path: "/documents" },
  ];

  return (
    <div style={{ display:"flex", height:"100dvh", background:bg, overflow:"hidden", transition:"background 0.2s" }}>

      {/* Desktop sidebar */}
      <div className="md-sidebar">
        <Sidebar onClose={() => setSidebarOpen(false)}/>
      </div>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}
          style={{ position:"fixed", inset:0, zIndex:40, background:"rgba(15,23,42,0.45)", backdropFilter:"blur(4px)", WebkitBackdropFilter:"blur(4px)" }}/>
      )}

      {/* Mobile drawer */}
      <div style={{ position:"fixed", top:0, left:0, bottom:0, zIndex:50, transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)", transition:"transform 0.28s cubic-bezier(0.4,0,0.2,1)", willChange:"transform" }}>
        <Sidebar onClose={() => setSidebarOpen(false)}/>
      </div>

      {/* Main */}
      <div style={{ display:"flex", flexDirection:"column", flex:1, minWidth:0, overflow:"hidden" }}>
        <TopBar onMenuClick={() => setSidebarOpen(true)}/>
        <main style={{ flex:1, overflowY:"auto", overflowX:"hidden", WebkitOverflowScrolling:"touch" } as React.CSSProperties}>
          <div key={pageKey} className="page-enter">
            <Outlet/>
          </div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="mobile-bottom-nav" style={{ background:navBg, borderTop:`1px solid ${navBd}` }}>
        {bottomNavItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <button key={item.path} onClick={() => navigate(item.path)}
              style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:3, flex:1, height:"100%", border:"none", background:"transparent", cursor:"pointer", color: isActive ? "#2563eb" : isDark ? "var(--text3)" : "#94a3b8", transition:"color 0.15s", position:"relative" }}>
              {item.special ? (
                <div style={{ width:44, height:44, borderRadius:"50%", background:"linear-gradient(135deg, #2563eb, #4338ca)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 14px rgba(37,99,235,0.4)", marginBottom:2 }}>
                  <item.icon size={20} style={{ color:"white" }}/>
                </div>
              ) : (
                <>
                  <div style={{ position:"relative" }}>
                    <item.icon size={22} strokeWidth={isActive ? 2.5 : 1.8}/>
                    {item.badge && item.badge > 0 && (
                      <span style={{ position:"absolute", top:-4, right:-6, minWidth:14, height:14, background:"#ef4444", borderRadius:999, fontSize:8, fontWeight:800, color:"white", display:"flex", alignItems:"center", justifyContent:"center", padding:"0 3px" }}>
                        {item.badge > 9 ? "9+" : item.badge}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize:10, fontWeight: isActive ? 700 : 500 }}>{item.label}</span>
                  {isActive && <div style={{ position:"absolute", bottom:0, width:24, height:3, background:"#2563eb", borderRadius:"3px 3px 0 0" }}/>}
                </>
              )}
            </button>
          );
        })}
      </nav>

      <style>{`
        .md-sidebar { display: none; }
        @media (min-width: 768px) { .md-sidebar { display: flex !important; flex-shrink: 0; } }
      `}</style>
    </div>
  );
}
