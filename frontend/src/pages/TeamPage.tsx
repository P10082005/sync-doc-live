import { useState, useEffect } from "react";
import { UserPlus, Pencil, Trash2, X, ChevronLeft, ChevronRight, Search, CheckCircle } from "lucide-react";
import { fetchTeamMembers, inviteTeamMember, updateTeamMemberRole, removeTeamMember, TeamMember } from "../lib/teamApi";

type Member = { id: string; name: string; email: string; role: string; status: string; lastActive: string; initials: string; color: string };

const roleMeta: Record<string, { bg: string; color: string; border: string }> = {
  Owner:  { bg:"#fffbeb", color:"#d97706", border:"#fde68a" },
  Editor: { bg:"#eff6ff", color:"#2563eb", border:"#bfdbfe" },
  Viewer: { bg:"#f8fafc", color:"#64748b", border:"#e2e8f0" },
};

const colors = ["#f59e0b","#6366f1","#14b8a6","#ec4899","#22c55e","#3b82f6","#a855f7","#f97316"];

function mapMember(member: TeamMember): Member {
  const initials = member.name
    .trim()
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const colors = ["#f59e0b", "#6366f1", "#14b8a6", "#ec4899", "#22c55e", "#3b82f6", "#a855f7", "#f97316"];
  const color = colors[member.name.length % colors.length];
  const lastActive = member.status === "invited" ? "—" : "Active now";

  return {
    id: member._id,
    name: member.name,
    email: member.email,
    role: member.role,
    status: member.status === "active" ? "Active" : "Invited",
    lastActive,
    initials,
    color,
  };
}

export default function TeamPage() {
  const [tab, setTab]           = useState("all");
  const [page, setPage]         = useState(1);
  const [members, setMembers]   = useState<Member[]>([]);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole]   = useState("Editor");
  const [editId, setEditId]     = useState<string|null>(null);
  const [editRole, setEditRole] = useState("");
  const [toast, setToast]       = useState("");
  const [search, setSearch]     = useState("");
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    let active = true;
    fetchTeamMembers()
      .then((team) => {
        if (!active) return;
        setMembers(team.map(mapMember));
      })
      .catch(() => {
        if (!active) return;
        setToast("Unable to load team members");
      });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => { setToast(msg); setTimeout(()=>setToast(""), 2500); };

  const handleInvite = async () => {
    if (!inviteName.trim() || !inviteEmail.trim()) return;
    setLoading(true);
    try {
      const invited = await inviteTeamMember({ name: inviteName, email: inviteEmail, role: inviteRole });
      setMembers((prev) => [...prev, mapMember(invited)]);
      setInviteName("");
      setInviteEmail("");
      setInviteRole("Editor");
      setShowInvite(false);
      showToast(`Invite sent to ${inviteEmail}!`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Invite failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (m: Member) => {
    if (m.role === "Owner") {
      showToast("Cannot remove the workspace owner.");
      return;
    }
    if (!window.confirm(`Remove ${m.name} from the workspace?`)) return;

    try {
      await removeTeamMember(m.id);
      setMembers((prev) => prev.filter((x) => x.id !== m.id));
      showToast(`${m.name} removed successfully.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Remove failed");
    }
  };

  const handleSaveRole = async (id: string) => {
    if (!editRole) return;
    try {
      await updateTeamMemberRole(id, editRole);
      setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: editRole } : m)));
      setEditId(null);
      showToast("Role updated successfully!");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed");
    }
  };

  const filtered = members.filter(m => {
    const matchTab = tab==="all" || (tab==="pending" && m.status==="Invited") || (tab==="admins" && m.role==="Owner");
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="page-wrapper">
      {toast && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:100, background:"#0f172a", color:"white", padding:"12px 20px", borderRadius:12, fontSize:13, fontWeight:600, display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 24px rgba(0,0,0,0.2)" }}>
          <CheckCircle size={15} style={{ color:"#4ade80" }}/> {toast}
        </div>
      )}

      <div className="page-header">
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#0f172a", letterSpacing:"-0.4px" }}>Team Members</h1>
          <p style={{ fontSize:13, color:"#64748b", marginTop:4 }}>Manage your organization's members and permissions.</p>
        </div>
        <button onClick={() => setShowInvite(true)} className="btn-primary" style={{ height:42, borderRadius:999, fontSize:13, padding:"0 16px", alignSelf:"flex-start" }}>
          <UserPlus size={15}/> Invite Member
        </button>
      </div>

      {/* Invite modal */}
      {showInvite && (
        <div style={{ position:"fixed", inset:0, zIndex:50, background:"rgba(15,23,42,0.45)", backdropFilter:"blur(6px)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
          <div style={{ background:"white", borderRadius:22, width:"100%", maxWidth:420, boxShadow:"0 24px 64px rgba(0,0,0,0.18)", overflow:"hidden" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"18px 20px", borderBottom:"1px solid #f1f5f9" }}>
              <h2 style={{ fontSize:16, fontWeight:800, color:"#0f172a" }}>Invite Team Member</h2>
              <button onClick={() => setShowInvite(false)} style={{ width:32, height:32, borderRadius:9, border:"none", background:"#f1f5f9", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b" }}><X size={15}/></button>
            </div>
            <div style={{ padding:"18px 20px", display:"flex", flexDirection:"column", gap:14 }}>
              <div>
                <label style={{ fontSize:13, fontWeight:700, color:"#1e293b", display:"block", marginBottom:6 }}>Full Name</label>
                <input value={inviteName} onChange={e=>setInviteName(e.target.value)} placeholder="e.g. John Smith"
                  style={{ width:"100%", height:44, padding:"0 14px", border:"1.5px solid #e2e8f0", borderRadius:11, fontSize:14, color:"#0f172a", outline:"none", boxSizing:"border-box" }}/>
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:700, color:"#1e293b", display:"block", marginBottom:6 }}>Email Address</label>
                <input type="email" value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} placeholder="email@company.com"
                  style={{ width:"100%", height:44, padding:"0 14px", border:"1.5px solid #e2e8f0", borderRadius:11, fontSize:14, color:"#0f172a", outline:"none", boxSizing:"border-box" }}/>
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:700, color:"#1e293b", display:"block", marginBottom:6 }}>Role</label>
                <select value={inviteRole} onChange={e=>setInviteRole(e.target.value)}
                  style={{ width:"100%", height:44, padding:"0 14px", border:"1.5px solid #e2e8f0", borderRadius:11, fontSize:14, color:"#0f172a", outline:"none", background:"white", boxSizing:"border-box" }}>
                  <option>Editor</option>
                  <option>Viewer</option>
                  <option>Owner</option>
                </select>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, padding:"14px 20px", borderTop:"1px solid #f1f5f9" }}>
              <button className="btn-secondary" onClick={() => setShowInvite(false)} style={{ flex:1, height:44, borderRadius:999, fontSize:13 }}>Cancel</button>
              <button className="btn-primary" onClick={handleInvite} style={{ flex:1, height:44, borderRadius:999, fontSize:13 }}>Send Invite</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
        {/* Tabs + search */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 16px", borderBottom:"1px solid #f1f5f9", flexWrap:"wrap", gap:8 }}>
          <div style={{ display:"flex", gap:0, overflowX:"auto", scrollbarWidth:"none" }}>
            {[{id:"all",label:"All Members",count:members.length},{id:"admins",label:"Admins"},{id:"pending",label:"Pending",count:members.filter(m=>m.status==="Invited").length}].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{ display:"flex", alignItems:"center", gap:5, padding:"14px 4px", marginRight:18, fontSize:13, fontWeight:700, color:tab===t.id?"#2563eb":"#64748b", background:"none", border:"none", cursor:"pointer", borderBottom:`2px solid ${tab===t.id?"#2563eb":"transparent"}`, whiteSpace:"nowrap" }}>
                {t.label} {t.count!=null && <span style={{ fontSize:11, color:"#94a3b8" }}>({t.count})</span>}
              </button>
            ))}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:7, height:34, padding:"0 12px", border:"1.5px solid #e2e8f0", borderRadius:999, background:"#f8fafc", marginBottom:8 }}>
            <Search size={13} style={{ color:"#94a3b8", flexShrink:0 }}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search members…" style={{ fontSize:13, color:"#1e293b", background:"transparent", border:"none", outline:"none", width:130 }}/>
          </div>
        </div>

        <div className="team-table-header" style={{ padding:"10px 16px", background:"#f8fafc", borderBottom:"1px solid #f1f5f9", fontSize:11, fontWeight:800, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.08em" }}>
          <div>Name</div><div>Role</div><div>Status</div><div>Last Active</div><div style={{ textAlign:"right" }}>Actions</div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding:"40px 20px", textAlign:"center", color:"#94a3b8", fontSize:14 }}>No members found.</div>
        ) : filtered.map(m => {
          const rm = roleMeta[m.role] || roleMeta.Viewer;
          return (
            <div key={m.id} className="team-table-row"
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background="#fafafa"}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background="white"}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:36, height:36, borderRadius:"50%", background:m.color, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:12, fontWeight:800, flexShrink:0 }}>{m.initials}</div>
                <div style={{ minWidth:0 }}>
                  <p style={{ fontSize:13, fontWeight:700, color:"#1e293b" }}>{m.name}</p>
                  <p style={{ fontSize:11, color:"#94a3b8", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{m.email}</p>
                </div>
              </div>

              <div style={{ marginTop:4 }}>
                {editId===m.id ? (
                  <select value={editRole} onChange={e=>setEditRole(e.target.value)}
                    style={{ height:30, padding:"0 8px", border:"1.5px solid #bfdbfe", borderRadius:8, fontSize:12, color:"#2563eb", background:"white", outline:"none" }}>
                    <option>Owner</option><option>Editor</option><option>Viewer</option>
                  </select>
                ) : (
                  <span style={{ fontSize:11, fontWeight:800, background:rm.bg, color:rm.color, border:`1px solid ${rm.border}`, padding:"3px 10px", borderRadius:999, textTransform:"uppercase", letterSpacing:"0.04em" }}>{m.role}</span>
                )}
              </div>

              <div className="team-col" style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:7, height:7, borderRadius:"50%", background:m.status==="Active"?"#22c55e":"#e2e8f0" }}/>
                <span style={{ fontSize:12, color:m.status==="Active"?"#1e293b":"#94a3b8" }}>{m.status}</span>
              </div>
              <p className="team-col" style={{ fontSize:12, color:"#94a3b8" }}>{m.lastActive}</p>

              <div className="team-actions-col">
                {m.status==="Invited" ? (
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <button onClick={() => showToast(`Invite resent to ${m.email}`)} style={{ fontSize:12, fontWeight:700, color:"#2563eb", background:"none", border:"none", cursor:"pointer" }}>Resend</button>
                    <button onClick={() => handleDelete(m)} style={{ width:28, height:28, borderRadius:7, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#94a3b8" }}><X size={13}/></button>
                  </div>
                ) : editId===m.id ? (
                  <div style={{ display:"flex", gap:4 }}>
                    <button onClick={() => handleSaveRole(m.id)} style={{ height:28, padding:"0 10px", borderRadius:7, border:"none", background:"#2563eb", color:"white", fontSize:12, fontWeight:700, cursor:"pointer" }}>Save</button>
                    <button onClick={() => setEditId(null)} style={{ height:28, padding:"0 10px", borderRadius:7, border:"1.5px solid #e2e8f0", background:"white", color:"#475569", fontSize:12, fontWeight:700, cursor:"pointer" }}>Cancel</button>
                  </div>
                ) : (
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <button onClick={() => { setEditId(m.id); setEditRole(m.role); }} title="Edit role"
                      style={{ width:28, height:28, borderRadius:7, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#94a3b8", transition:"all 0.15s" }}
                      onMouseEnter={e=>{e.currentTarget.style.background="#eff6ff";e.currentTarget.style.color="#2563eb";}}
                      onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#94a3b8";}}>
                      <Pencil size={13}/>
                    </button>
                    <button onClick={() => handleDelete(m)} title="Remove member" disabled={m.role==="Owner"}
                      style={{ width:28, height:28, borderRadius:7, border:"none", background:"transparent", cursor: m.role==="Owner"?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#94a3b8", transition:"all 0.15s", opacity:m.role==="Owner"?0.3:1 }}
                      onMouseEnter={e=>{if(m.role!=="Owner"){e.currentTarget.style.background="#fef2f2";e.currentTarget.style.color="#ef4444";}}}
                      onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#94a3b8";}}>
                      <Trash2 size={13}/>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 16px", borderTop:"1px solid #f1f5f9", flexWrap:"wrap", gap:8 }}>
          <p style={{ fontSize:12, color:"#64748b" }}>Showing {filtered.length} of {members.length} members</p>
          <div style={{ display:"flex", alignItems:"center", gap:4 }}>
            <button onClick={()=>setPage(Math.max(1,page-1))} style={{ width:32, height:32, borderRadius:9, border:"1.5px solid #e2e8f0", background:"white", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b" }}><ChevronLeft size={15}/></button>
            {[1,2,3].map(p => (
              <button key={p} onClick={()=>setPage(p)} style={{ width:32, height:32, borderRadius:9, border:page===p?"none":"1.5px solid #e2e8f0", cursor:"pointer", background:page===p?"#2563eb":"white", color:page===p?"white":"#64748b", fontSize:13, fontWeight:700, boxShadow:page===p?"0 3px 10px rgba(37,99,235,0.25)":"none" }}>{p}</button>
            ))}
            <button onClick={()=>setPage(Math.min(3,page+1))} style={{ width:32, height:32, borderRadius:9, border:"1.5px solid #e2e8f0", background:"white", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b" }}><ChevronRight size={15}/></button>
          </div>
        </div>
      </div>
    </div>
  );
}
