import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, CheckCircle, FolderOpen, Bot, UserPlus, Trash2 } from "lucide-react";
import { useNotif } from "../context/NotifContext";
import { useTheme } from "../context/ThemeContext";

type Notif = { id: number; group: string; type: string; user: string; initials: string; color: string; action: string; target: string; time: string; body: string; actions: { label: string; primary?: boolean }[]; read: boolean };

const initial: Notif[] = [
  { id:1, group:"TODAY",     type:"mention",  user:"Sarah Jenkins", initials:"SJ", color:"#818cf8", action:"mentioned you in",        target:"Q4 Strategy Deck.pptx",  time:"2m ago",   body:'"@Alex can you verify the projected growth numbers for the enterprise segment?"',    actions:[{label:"Reply",primary:true},{label:"View Context"}], read:false },
  { id:2, group:"TODAY",     type:"resolved", user:"David Chen",    initials:"DC", color:"#2dd4bf", action:"resolved your comment on",  target:"API Documentation v2",   time:"1h ago",   body:"The security protocols have been updated as per your suggestion.",                   actions:[], read:false },
  { id:3, group:"YESTERDAY", type:"invite",   user:"Admin",         initials:"AD", color:"#3b82f6", action:"invited you to the folder", target:"Product Roadmap 2024",   time:"Yesterday",body:"",                                                                                   actions:[{label:"Accept Invite",primary:true},{label:"Decline"}], read:false },
  { id:4, group:"YESTERDAY", type:"bot",      user:"SyncDoc Bot",   initials:"SB", color:"#94a3b8", action:"updated 12 files in your",  target:"Recent Edits",           time:"Yesterday",body:"Automatic backups and versioning completed for all active projects.",              actions:[], read:true },
  { id:5, group:"THIS WEEK", type:"follow",   user:"Michael Scott", initials:"MS", color:"#fbbf24", action:"started following you.",    target:"",                        time:"Oct 24",   body:"",                                                                                   actions:[], read:true },
];

const typeIcon: Record<string, React.ReactNode> = {
  mention:  <MessageSquare size={10} style={{ color:"#3b82f6" }}/>,
  resolved: <CheckCircle   size={10} style={{ color:"#22c55e" }}/>,
  invite:   <FolderOpen    size={10} style={{ color:"#3b82f6" }}/>,
  bot:      <Bot           size={10} style={{ color:"#64748b" }}/>,
  follow:   <UserPlus      size={10} style={{ color:"#7c3aed" }}/>,
};

export default function NotificationsPage() {
  const nav = useNavigate();
  const { markAllRead } = useNotif();
  const { isDark } = useTheme();
  const [notifs, setNotifs] = useState<Notif[]>(initial);

  const s  = isDark ? "var(--surface)"  : "white";
  const b  = isDark ? "var(--border)"   : "#f1f5f9";
  const t  = isDark ? "var(--text)"     : "#0f172a";
  const t2 = isDark ? "var(--text2)"    : "#1e293b";
  const t3 = isDark ? "var(--text3)"    : "#94a3b8";

  const markRead = (id: number) => setNotifs(prev => prev.map(n => n.id===id ? {...n, read:true} : n));
  const deleteNotif = (id: number) => setNotifs(prev => prev.filter(n => n.id!==id));
  const handleMarkAll = () => { setNotifs(prev => prev.map(n=>({...n,read:true}))); markAllRead(); };

  const groups = [...new Set(notifs.map(n => n.group))];
  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className="notifications-wrapper">
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:10 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:t, letterSpacing:"-0.4px" }}>Notifications</h1>
          {unreadCount > 0 && <p style={{ fontSize:13, color:"#2563eb", marginTop:3, fontWeight:600 }}>{unreadCount} unread</p>}
        </div>
        <button onClick={handleMarkAll} style={{ fontSize:13, fontWeight:700, color:"#2563eb", background:"none", border:"none", cursor:"pointer" }}>
          Mark all as read
        </button>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
        {groups.map(group => (
          <div key={group}>
            <p style={{ fontSize:11, fontWeight:800, color:t3, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:10 }}>{group}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {notifs.filter(n => n.group===group).map(n => (
                <div key={n.id} onClick={() => markRead(n.id)}
                  style={{ background: n.read ? s : (isDark ? "#1a2744" : "#f0f7ff"), borderRadius:16, border:`1.5px solid ${n.type==="mention"||n.type==="invite" ? (n.read ? b : "#bfdbfe") : b}`, borderLeft:`4px solid ${n.type==="mention"||n.type==="invite" ? "#3b82f6" : (n.read ? b : b)}`, padding:"16px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", cursor:"pointer", transition:"all 0.2s", position:"relative" }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.boxShadow="0 4px 16px rgba(0,0,0,0.10)"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.boxShadow="0 1px 4px rgba(0,0,0,0.04)"}>

                  {/* Unread dot */}
                  {!n.read && <div style={{ position:"absolute", top:16, right:16, width:8, height:8, borderRadius:"50%", background:"#3b82f6" }}/>}

                  <div style={{ display:"flex", gap:12 }}>
                    <div style={{ position:"relative", flexShrink:0 }}>
                      <div style={{ width:38, height:38, borderRadius:"50%", background:n.color, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:12, fontWeight:800 }}>{n.initials}</div>
                      <div style={{ position:"absolute", bottom:-2, right:-2, width:18, height:18, borderRadius:"50%", background:s, border:`1px solid ${b}`, display:"flex", alignItems:"center", justifyContent:"center" }}>{typeIcon[n.type]}</div>
                    </div>

                    <div style={{ flex:1, minWidth:0, paddingRight:n.read ? 0 : 20 }}>
                      <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8 }}>
                        <p style={{ fontSize:13, color:t2, lineHeight:1.5, flex:1 }}>
                          <span style={{ fontWeight:700 }}>{n.user}</span>{" "}{n.action}{" "}
                          {n.target && <button onClick={e => { e.stopPropagation(); nav("/editor/1"); }} style={{ fontSize:13, color:"#2563eb", fontWeight:700, background:"none", border:"none", cursor:"pointer", padding:0 }}>{n.target}</button>}
                        </p>
                        <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
                          <span style={{ fontSize:11, color:t3, whiteSpace:"nowrap" }}>{n.time}</span>
                          <button onClick={e => { e.stopPropagation(); deleteNotif(n.id); }}
                            style={{ width:22, height:22, borderRadius:6, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:t3, transition:"all 0.15s" }}
                            onMouseEnter={e => { e.currentTarget.style.background="#fef2f2"; e.currentTarget.style.color="#ef4444"; }}
                            onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color=t3; }}>
                            <Trash2 size={11}/>
                          </button>
                        </div>
                      </div>

                      {n.body && <p style={{ fontSize:12, color:t3, marginTop:5, lineHeight:1.5, fontStyle:"italic" }}>{n.body}</p>}

                      {n.actions.length > 0 && (
                        <div style={{ display:"flex", gap:7, marginTop:10, flexWrap:"wrap" }}>
                          {n.actions.map(btn => (
                            <button key={btn.label} onClick={e => { e.stopPropagation(); markRead(n.id); }}
                              style={{ height:32, padding:"0 14px", borderRadius:999, fontSize:12, fontWeight:700, cursor:"pointer", border: btn.primary ? "none" : `1.5px solid ${b}`, background: btn.primary ? "#2563eb" : s, color: btn.primary ? "white" : t2, boxShadow: btn.primary ? "0 3px 10px rgba(37,99,235,0.25)" : "none", transition:"all 0.15s" }}>
                              {btn.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {notifs.length === 0 && (
          <div style={{ textAlign:"center", padding:"60px 20px" }}>
            <div style={{ width:56, height:56, background: isDark?"var(--surface2)":"#f1f5f9", borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px" }}>
              <CheckCircle size={26} style={{ color:"#94a3b8" }}/>
            </div>
            <p style={{ fontSize:16, fontWeight:700, color:t }}>All caught up!</p>
            <p style={{ fontSize:13, color:t3, marginTop:6 }}>No notifications to show.</p>
          </div>
        )}
      </div>
    </div>
  );
}
