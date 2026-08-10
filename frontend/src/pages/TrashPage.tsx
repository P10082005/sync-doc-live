import { useState } from "react";
import { Trash2, FileText, Image, Table, FolderOpen, RotateCcw, AlertTriangle, CheckCircle, X } from "lucide-react";

type Item = { id: number; name: string; size: string; type: string; location: string; deletedAt: string; icon: string };

const initial: Item[] = [
  { id: 1, name: "Q3 Financial Report_v2.docx", size: "1.4 MB", type: "Word Document", location: "Finance / Reports",  deletedAt: "Oct 24, 2023, 11:20 AM", icon: "doc"   },
  { id: 2, name: "hero-banner-concept.png",      size: "856 KB", type: "Image",         location: "Design Assets",     deletedAt: "Oct 23, 2023, 04:45 PM", icon: "image" },
  { id: 3, name: "Team_Onboarding_List.csv",     size: "12 KB",  type: "Spreadsheet",   location: "Human Resources",   deletedAt: "Oct 20, 2023, 09:12 AM", icon: "sheet" },
  { id: 4, name: "Product Brief Q2.docx",        size: "2.1 MB", type: "Word Document", location: "Product / Briefs",  deletedAt: "Oct 18, 2023, 02:30 PM", icon: "doc"   },
];

const iconMap: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
  doc:   { bg: "#eff6ff", color: "#3b82f6", icon: <FileText size={16} /> },
  image: { bg: "#fdf4ff", color: "#a855f7", icon: <Image    size={16} /> },
  sheet: { bg: "#f0fdf4", color: "#22c55e", icon: <Table    size={16} /> },
};

export default function TrashPage() {
  const [items, setItems]         = useState<Item[]>(initial);
  const [toast, setToast]         = useState("");
  const [toastType, setToastType] = useState<"success"|"error">("success");
  const [confirmItem, setConfirmItem] = useState<Item | null>(null);
  const [confirmEmpty, setConfirmEmpty] = useState(false);

  const showToast = (msg: string, type: "success"|"error" = "success") => {
    setToastType(type); setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleRestore = (item: Item) => {
    setItems(prev => prev.filter(i => i.id !== item.id));
    showToast(`"${item.name}" restored successfully!`, "success");
  };

  const handleDeleteConfirmed = (item: Item) => {
    setItems(prev => prev.filter(i => i.id !== item.id));
    setConfirmItem(null);
    showToast(`"${item.name}" permanently deleted.`, "error");
  };

  const handleEmptyConfirmed = () => {
    setItems([]);
    setConfirmEmpty(false);
    showToast("Trash emptied successfully!", "success");
  };

  return (
    <div className="page-wrapper">

      {/* Toast notification */}
      {toast && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:200, background:"#0f172a", color:"white", padding:"12px 20px", borderRadius:12, fontSize:13, fontWeight:600, display:"flex", alignItems:"center", gap:8, boxShadow:"0 8px 24px rgba(0,0,0,0.2)", animation:"fadeIn 0.2s ease" }}>
          <CheckCircle size={15} style={{ color: toastType==="success" ? "#4ade80" : "#f87171" }}/> {toast}
        </div>
      )}

      {/* Delete single item confirm modal */}
      {confirmItem && (
        <div style={{ position:"fixed", inset:0, zIndex:100, background:"rgba(15,23,42,0.5)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
          <div style={{ background:"white", borderRadius:20, width:"100%", maxWidth:380, boxShadow:"0 24px 64px rgba(0,0,0,0.2)", overflow:"hidden" }}>
            <div style={{ padding:"20px 20px 0", display:"flex", alignItems:"flex-start", gap:14 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:"#fef2f2", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Trash2 size={20} style={{ color:"#ef4444" }}/>
              </div>
              <div style={{ flex:1 }}>
                <h3 style={{ fontSize:16, fontWeight:800, color:"#0f172a", marginBottom:6 }}>Permanently Delete?</h3>
                <p style={{ fontSize:13, color:"#64748b", lineHeight:1.6 }}>
                  <strong style={{ color:"#1e293b" }}>"{confirmItem.name}"</strong> will be permanently deleted. This action cannot be undone.
                </p>
              </div>
              <button onClick={() => setConfirmItem(null)} style={{ width:30, height:30, borderRadius:8, border:"none", background:"#f1f5f9", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b", flexShrink:0 }}><X size={14}/></button>
            </div>
            <div style={{ display:"flex", gap:8, padding:"18px 20px" }}>
              <button onClick={() => setConfirmItem(null)} className="btn-secondary" style={{ flex:1, height:42, borderRadius:999, fontSize:13 }}>Cancel</button>
              <button onClick={() => handleDeleteConfirmed(confirmItem)}
                style={{ flex:1, height:42, borderRadius:999, border:"none", background:"#ef4444", color:"white", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty trash confirm modal */}
      {confirmEmpty && (
        <div style={{ position:"fixed", inset:0, zIndex:100, background:"rgba(15,23,42,0.5)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
          <div style={{ background:"white", borderRadius:20, width:"100%", maxWidth:380, boxShadow:"0 24px 64px rgba(0,0,0,0.2)", overflow:"hidden" }}>
            <div style={{ padding:"20px 20px 0", display:"flex", alignItems:"flex-start", gap:14 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:"#fef2f2", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Trash2 size={20} style={{ color:"#ef4444" }}/>
              </div>
              <div style={{ flex:1 }}>
                <h3 style={{ fontSize:16, fontWeight:800, color:"#0f172a", marginBottom:6 }}>Empty Trash?</h3>
                <p style={{ fontSize:13, color:"#64748b", lineHeight:1.6 }}>
                  All <strong style={{ color:"#1e293b" }}>{items.length} items</strong> will be permanently deleted. This cannot be undone.
                </p>
              </div>
              <button onClick={() => setConfirmEmpty(false)} style={{ width:30, height:30, borderRadius:8, border:"none", background:"#f1f5f9", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b", flexShrink:0 }}><X size={14}/></button>
            </div>
            <div style={{ display:"flex", gap:8, padding:"18px 20px" }}>
              <button onClick={() => setConfirmEmpty(false)} className="btn-secondary" style={{ flex:1, height:42, borderRadius:999, fontSize:13 }}>Cancel</button>
              <button onClick={handleEmptyConfirmed}
                style={{ flex:1, height:42, borderRadius:999, border:"none", background:"#ef4444", color:"white", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                Empty Trash
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 style={{ fontSize:22, fontWeight:800, color:"#0f172a", letterSpacing:"-0.4px" }}>Trash</h1>
          <p style={{ fontSize:13, color:"#64748b", marginTop:4 }}>{items.length} items · permanently deleted after 30 days.</p>
        </div>
        <button
          onClick={() => items.length > 0 && setConfirmEmpty(true)}
          style={{ display:"flex", alignItems:"center", gap:7, height:42, padding:"0 18px", borderRadius:999, border:"1.5px solid #fecaca", background:"white", color:"#ef4444", fontSize:13, fontWeight:700, cursor: items.length===0 ? "not-allowed" : "pointer", alignSelf:"flex-start", opacity: items.length===0 ? 0.4 : 1, transition:"all 0.15s" }}>
          <Trash2 size={14}/> Empty Trash
        </button>
      </div>

      {/* Empty state */}
      {items.length === 0 ? (
        <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", padding:"60px 20px", textAlign:"center", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ width:60, height:60, background:"#f1f5f9", borderRadius:18, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
            <Trash2 size={26} style={{ color:"#94a3b8" }}/>
          </div>
          <p style={{ fontSize:17, fontWeight:700, color:"#1e293b" }}>Trash is empty</p>
          <p style={{ fontSize:13, color:"#94a3b8", marginTop:6 }}>Deleted files will appear here for 30 days before being removed permanently.</p>
        </div>
      ) : (
        <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,0.04)", marginBottom:16 }}>

          {/* Desktop header */}
          <div className="trash-table-header" style={{ padding:"10px 16px", background:"#f8fafc", borderBottom:"1px solid #f1f5f9", fontSize:11, fontWeight:800, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.08em" }}>
            <div>Document Name</div>
            <div>Original Location</div>
            <div>Deleted Date</div>
            <div style={{ textAlign:"right" }}>Actions</div>
          </div>

          {items.map((item) => {
            const s = iconMap[item.icon] || iconMap.doc;
            return (
              <div key={item.id} className="trash-table-row"
                style={{ background: "white" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "#fafafa"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "white"}>

                {/* Name col */}
                <div style={{ display:"flex", alignItems:"center", gap:12, flex:1, minWidth:0 }}>
                  <div style={{ width:38, height:38, borderRadius:10, background:s.bg, color:s.color, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{s.icon}</div>
                  <div style={{ minWidth:0 }}>
                    <p style={{ fontSize:13, fontWeight:600, color:"#1e293b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.name}</p>
                    <p style={{ fontSize:11, color:"#94a3b8", marginTop:1 }}>{item.size} · {item.type}</p>
                  </div>
                </div>

                {/* Mobile meta */}
                <div className="list-row-meta">
                  <span><FolderOpen size={11} style={{ display:"inline", verticalAlign:"middle" }}/> {item.location}</span>
                  <span>· {item.deletedAt}</span>
                </div>

                {/* Desktop cols */}
                <div className="trash-col" style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:"#64748b" }}>
                  <FolderOpen size={13} style={{ color:"#94a3b8", flexShrink:0 }}/>
                  <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.location}</span>
                </div>
                <p className="trash-col" style={{ fontSize:12, color:"#94a3b8" }}>{item.deletedAt}</p>

                {/* Action buttons */}
                <div style={{ display:"flex", alignItems:"center", gap:8, justifyContent:"flex-end", flexShrink:0 }}>
                  <button
                    onClick={() => handleRestore(item)}
                    style={{ display:"flex", alignItems:"center", gap:5, height:32, padding:"0 14px", borderRadius:999, border:"1.5px solid #bfdbfe", background:"#eff6ff", fontSize:12, fontWeight:700, color:"#2563eb", cursor:"pointer", transition:"all 0.15s", whiteSpace:"nowrap" }}
                    onMouseEnter={e => { e.currentTarget.style.background="#dbeafe"; }}
                    onMouseLeave={e => { e.currentTarget.style.background="#eff6ff"; }}>
                    <RotateCcw size={12}/> Restore
                  </button>
                  <button
                    onClick={() => setConfirmItem(item)}
                    style={{ display:"flex", alignItems:"center", gap:5, height:32, padding:"0 14px", borderRadius:999, border:"1.5px solid #fecaca", background:"#fef2f2", fontSize:12, fontWeight:700, color:"#ef4444", cursor:"pointer", transition:"all 0.15s", whiteSpace:"nowrap" }}
                    onMouseEnter={e => { e.currentTarget.style.background="#fee2e2"; }}
                    onMouseLeave={e => { e.currentTarget.style.background="#fef2f2"; }}>
                    <Trash2 size={12}/> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom info cards */}
      <div className="trash-bottom-grid">
        <div style={{ background:"white", borderRadius:18, border:"1.5px solid #f1f5f9", padding:"18px", display:"flex", gap:14, boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ width:42, height:42, borderRadius:12, background:"#fef3c7", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <AlertTriangle size={19} style={{ color:"#f59e0b" }}/>
          </div>
          <div>
            <p style={{ fontSize:13, fontWeight:800, color:"#1e293b" }}>Auto-Cleanup Reminder</p>
            <p style={{ fontSize:12, color:"#64748b", marginTop:4, lineHeight:1.6 }}>
              SyncDoc auto-removes items older than 30 days. You have{" "}
              <span style={{ color:"#2563eb", fontWeight:700 }}>12 items</span>{" "}
              scheduled for deletion this weekend.
            </p>
          </div>
        </div>
        <div style={{ background:"linear-gradient(135deg, #eff6ff, #e0e7ff)", borderRadius:18, border:"1.5px solid #dbeafe", padding:18, textAlign:"center" }}>
          <p style={{ fontSize:10, fontWeight:800, color:"#2563eb", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>Storage Reclaimed</p>
          <p style={{ fontSize:36, fontWeight:900, color:"#1d4ed8", letterSpacing:"-1px", lineHeight:1 }}>2.4 GB</p>
          <p style={{ fontSize:12, color:"#3b82f6", marginTop:5 }}>From deleted items</p>
        </div>
      </div>
    </div>
  );
}
