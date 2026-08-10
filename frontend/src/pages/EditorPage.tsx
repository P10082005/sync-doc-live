import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MessageSquare, Clock, BarChart2, Bold, Italic, Underline,
  Link2, Bookmark, Send, X, RotateCcw, Save, Share2,
  List, AlignLeft, AlignCenter, AlignRight, Plus, Trash2
} from "lucide-react";
import { documentsApi } from "../lib/api";

const versions = [
  { id: "v1", label: "Current Version",           user: "Sarah Chen",     time: "Today, 10:42 AM",     initials: "SC", color: "#ec4899", active: true },
  { id: "v2", label: "Internal Review Milestone", user: "Marcus Thorne",  time: "Yesterday, 4:15 PM",  initials: "MT", color: "#6366f1", bookmarked: true },
  { id: "v3", label: "Auto-saved draft",           user: "Lena Rodriguez", time: "Yesterday, 11:20 AM", initials: "LR", color: "#14b8a6" },
  { id: "v4", label: "Client Approval Draft",      user: "Sarah Chen",     time: "Mar 24, 9:05 AM",     initials: "SC", color: "#ec4899", bookmarked: true },
];

type Comment = { id: number; user: string; initials: string; color: string; time: string; text: string; resolved: boolean };

const seed: Comment[] = [
  { id: 1, user: "Mark J.",     initials: "MJ", color: "#f59e0b", time: "10:45 AM", text: "Do we have the final hex codes for the emerald accent?", resolved: false },
  { id: 2, user: "Sarah Blake", initials: "SB", color: "#ec4899", time: "Just now", text: "Added the reference image for the branding meeting at 2 PM.", resolved: false },
];

const NEW_HTML    = `<h1 style="font-size:28px;font-weight:900;color:#0f172a;margin-bottom:12px;outline:none">Untitled Document</h1><p style="color:#475569;line-height:1.8;outline:none">Start typing your document here...</p>`;
const EXIST_HTML  = `<h1 style="font-size:28px;font-weight:900;color:#0f172a;margin-bottom:12px;outline:none">Product Vision &amp; Quarterly Roadmap</h1><p style="color:#94a3b8;font-size:13px;margin-bottom:16px;outline:none">Last edited 2 minutes ago by Alex Reed</p><p style="color:#475569;line-height:1.8;margin-bottom:16px;outline:none">Our primary objective for this quarter is to unify the document infrastructure and introduce real-time block-level synchronization.</p><p style="color:#374151;line-height:1.8;padding-left:18px;border-left:4px solid #2563eb;margin-bottom:16px;outline:none">The new design system focuses on high-stakes collaborative productivity — clarity, focus, and intellectual calm.</p><p style="color:#475569;line-height:1.8;outline:none">Continue writing your document here...</p>`;

void EXIST_HTML;

export default function EditorPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const isNew = id === "new";
  const editorRef = useRef<HTMLDivElement>(null);

  const [panel, setPanel]       = useState<"comments"|"history"|"analytics">("comments");
  const [showHistory, setShowHistory] = useState(false);
  const [selVer, setSelVer]     = useState("v2");
  const [showPanel, setShowPanel] = useState(false);
  const [comments, setComments] = useState<Comment[]>(seed);
  const [replies, setReplies]   = useState<Record<number,string>>({});
  const [newComment, setNewComment] = useState("");
  const [docTitle, setDocTitle] = useState(isNew ? "Untitled Document" : "Product Vision & Quarterly Roadmap");
  const [saved, setSaved]       = useState(false);
  const [saveError, setSaveError] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [activeFormats, setActiveFormats] = useState<string[]>([]);

  const selVersion = versions.find(v => v.id === selVer);

  useEffect(() => {
    const loadDocument = async () => {
      if (isNew) {
        if (editorRef.current) editorRef.current.innerHTML = NEW_HTML;
        updateWordCount();
        return;
      }
      try {
        const documentRecord = await documentsApi.get(id!);
        setDocTitle(documentRecord.title);
        if (editorRef.current) editorRef.current.innerHTML = documentRecord.content || "<p></p>";
        updateWordCount();
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : "Could not load document");
      }
    };
    void loadDocument();
  }, [id, isNew]);

  const updateWordCount = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText || "";
      setWordCount(text.trim().split(/\s+/).filter(Boolean).length);
    }
  };

  const execCmd = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    editorRef.current?.focus();
    updateWordCount();
    checkFormats();
  };

  const checkFormats = () => {
    const active: string[] = [];
    if (document.queryCommandState("bold"))      active.push("bold");
    if (document.queryCommandState("italic"))    active.push("italic");
    if (document.queryCommandState("underline")) active.push("underline");
    setActiveFormats(active);
  };

  const handleSave = async () => {
    const content = editorRef.current?.innerHTML || "";
    try {
      setSaveError("");
      const payload = { title: docTitle.trim() || "Untitled Document", content, nodes: [] };
      const documentRecord = isNew
        ? await documentsApi.create(payload)
        : await documentsApi.update(id!, payload);
      setDocTitle(documentRecord.title);
      setSaved(true);
      if (isNew) nav(`/editor/${documentRecord._id}`, { replace: true });
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Could not save document");
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments(prev => [...prev, { id: Date.now(), user: "You", initials: "YO", color: "#2563eb", time: "Just now", text: newComment, resolved: false }]);
    setNewComment("");
  };

  const handleReply = (cid: number) => {
    if (!replies[cid]?.trim()) return;
    setComments(prev => [...prev, { id: Date.now(), user: "You", initials: "YO", color: "#2563eb", time: "Just now", text: replies[cid], resolved: false }]);
    setReplies(prev => ({ ...prev, [cid]: "" }));
  };

  const handleResolve = (cid: number) => {
    setComments(prev => prev.map(c => c.id === cid ? { ...c, resolved: true } : c));
  };

  const handleDeleteComment = (cid: number) => {
    setComments(prev => prev.filter(c => c.id !== cid));
  };

  const toolbarBtn = (label: string, Icon: React.ElementType, cmd: string, val?: string) => (
    <button key={label} title={label} onClick={() => execCmd(cmd, val)}
      style={{ width:34, height:34, borderRadius:8, border: activeFormats.includes(cmd) ? "1.5px solid #2563eb" : "none", background: activeFormats.includes(cmd) ? "#eff6ff" : "transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color: activeFormats.includes(cmd) ? "#2563eb" : "#64748b", transition:"all 0.15s", flexShrink:0 }}
      onMouseEnter={e => { if (!activeFormats.includes(cmd)) { e.currentTarget.style.background="#f1f5f9"; e.currentTarget.style.color="#1e293b"; }}}
      onMouseLeave={e => { if (!activeFormats.includes(cmd)) { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#64748b"; }}}>
      <Icon size={15}/>
    </button>
  );

  /* ── Version history ── */
  if (showHistory) return (
    <div className="version-history-root">
      <div className="version-timeline">
        <div style={{ padding:"14px", borderBottom:"1px solid #f1f5f9", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:14, fontWeight:800, color:"#0f172a" }}>Version History</span>
          <button onClick={() => setShowHistory(false)} style={{ width:30, height:30, borderRadius:8, border:"none", background:"#f1f5f9", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b" }}><X size={14}/></button>
        </div>
        <div style={{ overflowY:"auto", padding:"6px 8px 8px" }}>
          {versions.map(v => (
            <button key={v.id} onClick={() => setSelVer(v.id)}
              style={{ width:"100%", textAlign:"left", padding:"10px", borderRadius:12, border:"none", background: selVer===v.id ? "#eff6ff" : "transparent", outline: selVer===v.id ? "1.5px solid #bfdbfe" : "1.5px solid transparent", cursor:"pointer", marginBottom:3 }}>
              <div style={{ display:"flex", justifyContent:"space-between" }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <p style={{ fontSize:12, fontWeight:700, color:"#1e293b" }}>{v.label}</p>
                    {v.active && <span style={{ fontSize:9, fontWeight:800, background:"#dcfce7", color:"#16a34a", padding:"2px 6px", borderRadius:999 }}>ACTIVE</span>}
                  </div>
                  <p style={{ fontSize:11, color:"#64748b", marginTop:3 }}>{v.user} · {v.time}</p>
                </div>
                {v.bookmarked && <Bookmark size={12} style={{ color:"#3b82f6", fill:"#3b82f6", flexShrink:0 }}/>}
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="version-preview">
        <div style={{ background:"white", borderBottom:"1px solid #f1f5f9", padding:"12px 16px", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap", flexShrink:0 }}>
          <div style={{ flex:1 }}>
            <span style={{ fontSize:12, color:"#64748b" }}>Viewing: </span>
            <span style={{ fontSize:12, fontWeight:700, color:"#2563eb" }}>{selVersion?.label}</span>
            <span style={{ fontSize:11, color:"#94a3b8", marginLeft:8 }}>by {selVersion?.user}</span>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button className="btn-secondary" style={{ height:36, borderRadius:999, fontSize:12, padding:"0 12px" }}><RotateCcw size={13}/> Copy</button>
            <button className="btn-primary" onClick={() => setShowHistory(false)} style={{ height:36, borderRadius:999, fontSize:12, padding:"0 12px" }}>Restore Version</button>
          </div>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"24px 16px" }}>
          <div style={{ maxWidth:680, margin:"0 auto", background:"white", borderRadius:20, border:"1.5px solid #f1f5f9", padding:"28px 24px", boxShadow:"0 4px 20px rgba(0,0,0,0.06)" }}>
            <h1 style={{ fontSize:24, fontWeight:900, color:"#0f172a", marginBottom:16 }}>Q2 Growth Strategy &amp; Market Expansion</h1>
            <p style={{ fontSize:14, color:"#475569", lineHeight:1.8, marginBottom:16 }}>This document outlines our comprehensive approach to market dominance in the upcoming quarter. Following exceptional performance in Q1, we are doubling down on core enterprise offerings.</p>
            <div style={{ borderLeft:"4px solid #2563eb", paddingLeft:18, marginBottom:16 }}>
              <p style={{ fontSize:11, fontWeight:800, color:"#2563eb", marginBottom:10, textTransform:"uppercase" }}>★ Strategic Priorities</p>
              {["Accelerate customer acquisition through targeted ABM campaigns.","Launch SyncDoc Enterprise Plus with advanced security.","Reduce churn rate to under 3.5%."].map((t,i) => (
                <div key={i} style={{ display:"flex", gap:10, marginBottom:8 }}>
                  <span style={{ color:"#3b82f6", flexShrink:0 }}>•</span>
                  <p style={{ fontSize:14, color:"#374151", lineHeight:1.7 }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  /* ── Main Editor ── */
  return (
    <div className="editor-root">
      {/* Editor area */}
      <div className="editor-main">

        {/* Doc title bar */}
        <div style={{ background:"white", borderBottom:"1px solid #f1f5f9", padding:"10px 16px", display:"flex", alignItems:"center", gap:10, flexShrink:0, flexWrap:"wrap" }}>
          <input
            value={docTitle}
            onChange={e => setDocTitle(e.target.value)}
            style={{ flex:1, fontSize:15, fontWeight:700, color:"#0f172a", border:"none", outline:"none", background:"transparent", minWidth:120 }}
            placeholder="Document title..."
          />
          <div style={{ display:"flex", gap:6, flexShrink:0 }}>
            <button onClick={handleSave} style={{ display:"flex", alignItems:"center", gap:5, height:34, padding:"0 14px", borderRadius:999, border:"1.5px solid #e2e8f0", background: saved ? "#f0fdf4" : "white", color: saved ? "#16a34a" : "#475569", fontSize:12, fontWeight:700, cursor:"pointer", transition:"all 0.2s" }}>
              <Save size={13}/> {saved ? "Saved!" : "Save"}
            </button>
            <button onClick={() => nav("/share")} style={{ display:"flex", alignItems:"center", gap:5, height:34, padding:"0 14px", borderRadius:999, border:"none", background:"#2563eb", color:"white", fontSize:12, fontWeight:700, cursor:"pointer" }}>
              <Share2 size={13}/> Share
            </button>
          </div>
        </div>
        {saveError && <p role="alert" style={{ margin:0, padding:"8px 16px", background:"#fef2f2", color:"#b91c1c", fontSize:12 }}>{saveError}</p>}

        {/* Formatting toolbar */}
        <div className="editor-toolbar">
          <select onChange={e => execCmd("formatBlock", e.target.value)} style={{ height:30, padding:"0 8px", border:"1.5px solid #e2e8f0", borderRadius:8, fontSize:12, color:"#475569", background:"white", cursor:"pointer", outline:"none" }}>
            <option value="p">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
          </select>
          <div style={{ width:1, height:20, background:"#e2e8f0", margin:"0 4px" }}/>
          {toolbarBtn("Bold",      Bold,       "bold")}
          {toolbarBtn("Italic",    Italic,     "italic")}
          {toolbarBtn("Underline", Underline,  "underline")}
          <div style={{ width:1, height:20, background:"#e2e8f0", margin:"0 4px" }}/>
          {toolbarBtn("Align Left",   AlignLeft,   "justifyLeft")}
          {toolbarBtn("Align Center", AlignCenter, "justifyCenter")}
          {toolbarBtn("Align Right",  AlignRight,  "justifyRight")}
          <div style={{ width:1, height:20, background:"#e2e8f0", margin:"0 4px" }}/>
          {toolbarBtn("Bullet List", List, "insertUnorderedList")}
          <button title="Add Link" onClick={() => { const url = prompt("Enter URL:"); if (url) execCmd("createLink", url); }}
            style={{ width:34, height:34, borderRadius:8, border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b" }}>
            <Link2 size={15}/>
          </button>

          <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:"auto" }}>
            <span style={{ fontSize:11, color:"#94a3b8" }}>{wordCount} words</span>
            <div style={{ display:"flex" }}>
              {["#6366f1","#ec4899","#f59e0b"].map((c,i) => (
                <div key={i} style={{ width:22, height:22, borderRadius:"50%", background:c, border:"2px solid white", marginLeft:i>0?-6:0, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:8, fontWeight:800 }}>
                  {["AR","SB","JR"][i]}
                </div>
              ))}
            </div>
            <span style={{ fontSize:11, color:"#64748b" }}>3 editing</span>
            <button onClick={() => setShowPanel(!showPanel)} className="panel-toggle-btn"
              style={{ width:32, height:32, borderRadius:8, border:"1.5px solid #e2e8f0", background: showPanel?"#eff6ff":"white", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color: showPanel?"#2563eb":"#64748b", marginLeft:4 }}>
              <MessageSquare size={14}/>
            </button>
          </div>
        </div>

        {/* Document canvas — fully editable */}
        <div className="editor-canvas">
          <div className="editor-doc-inner">
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={updateWordCount}
              onKeyUp={checkFormats}
              onMouseUp={checkFormats}
              style={{ minHeight:400, outline:"none", fontSize:15, color:"#374151", lineHeight:1.8, caretColor:"#2563eb" }}
            />
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className={`editor-panel${showPanel ? " panel-open" : ""}`}>
        {/* Tabs */}
        <div style={{ display:"flex", borderBottom:"1px solid #f1f5f9", flexShrink:0 }}>
          {([["comments",MessageSquare,"Comments"],["history",Clock,"History"],["analytics",BarChart2,"Stats"]] as const).map(([pid, Icon, label]) => (
            <button key={pid} title={label}
              onClick={() => { if (pid==="history") setShowHistory(true); else setPanel(pid as "comments"|"analytics"); }}
              style={{ flex:1, height:46, border:"none", cursor:"pointer", background:"transparent", borderBottom: panel===pid && pid!=="history" ? "2px solid #2563eb" : "2px solid transparent", color: panel===pid && pid!=="history" ? "#2563eb" : "#94a3b8", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.15s" }}>
              <Icon size={16}/>
            </button>
          ))}
        </div>

        {/* Comments panel */}
        {panel==="comments" && (
          <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column" }}>
            <div style={{ padding:"10px 12px", borderBottom:"1px solid #f8fafc", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <span style={{ fontSize:11, fontWeight:800, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.08em" }}>Comments ({comments.filter(c=>!c.resolved).length})</span>
              <button onClick={() => setComments(prev => prev.map(c=>({...c,resolved:true})))} style={{ fontSize:12, fontWeight:700, color:"#2563eb", background:"none", border:"none", cursor:"pointer" }}>Resolve all</button>
            </div>

            {/* New comment input */}
            <div style={{ padding:"10px 10px", borderBottom:"1px solid #f8fafc" }}>
              <textarea
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                rows={2}
                style={{ width:"100%", padding:"8px 10px", border:"1.5px solid #e2e8f0", borderRadius:10, fontSize:12, color:"#1e293b", outline:"none", resize:"none", fontFamily:"inherit", boxSizing:"border-box" }}
              />
              <button onClick={handleAddComment} className="btn-primary" style={{ width:"100%", height:34, borderRadius:999, fontSize:12, marginTop:6, boxShadow:"none" }}>
                <Plus size={13}/> Add Comment
              </button>
            </div>

            <div style={{ padding:"8px 10px", display:"flex", flexDirection:"column", gap:8 }}>
              {comments.filter(c=>!c.resolved).map(c => (
                <div key={c.id} style={{ background:"#f8fafc", borderRadius:14, padding:"12px", opacity:1 }}>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                      <div style={{ width:24, height:24, borderRadius:"50%", background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:9, fontWeight:800 }}>{c.initials}</div>
                      <span style={{ fontSize:12, fontWeight:700, color:"#1e293b" }}>{c.user}</span>
                      <span style={{ fontSize:11, color:"#94a3b8" }}>{c.time}</span>
                    </div>
                    <div style={{ display:"flex", gap:4 }}>
                      <button onClick={() => handleResolve(c.id)} title="Resolve" style={{ width:22, height:22, borderRadius:6, border:"none", background:"#f0fdf4", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#16a34a", fontSize:10, fontWeight:800 }}>✓</button>
                      <button onClick={() => handleDeleteComment(c.id)} title="Delete" style={{ width:22, height:22, borderRadius:6, border:"none", background:"#fef2f2", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                        <Trash2 size={10} style={{ color:"#ef4444" }}/>
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize:12, color:"#475569", lineHeight:1.6, marginBottom:8 }}>{c.text}</p>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <input
                      value={replies[c.id]||""}
                      onChange={e => setReplies(prev=>({...prev,[c.id]:e.target.value}))}
                      onKeyDown={e => { if(e.key==="Enter") handleReply(c.id); }}
                      placeholder="Reply…"
                      style={{ flex:1, height:30, padding:"0 10px", background:"white", border:"1.5px solid #e2e8f0", borderRadius:999, fontSize:12, outline:"none", color:"#1e293b" }}
                    />
                    <button onClick={() => handleReply(c.id)} style={{ width:30, height:30, borderRadius:"50%", background:"#2563eb", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Send size={12} style={{ color:"white" }}/>
                    </button>
                  </div>
                </div>
              ))}

              {comments.filter(c=>c.resolved).length > 0 && (
                <div style={{ marginTop:4 }}>
                  <p style={{ fontSize:11, fontWeight:700, color:"#94a3b8", marginBottom:6 }}>Resolved ({comments.filter(c=>c.resolved).length})</p>
                  {comments.filter(c=>c.resolved).map(c => (
                    <div key={c.id} style={{ background:"#f8fafc", borderRadius:12, padding:"10px 12px", marginBottom:6, opacity:0.6 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:4 }}>
                        <div style={{ width:20, height:20, borderRadius:"50%", background:c.color, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:8, fontWeight:800 }}>{c.initials}</div>
                        <span style={{ fontSize:12, fontWeight:700, color:"#1e293b" }}>{c.user}</span>
                        <span style={{ fontSize:10, background:"#dcfce7", color:"#16a34a", padding:"1px 6px", borderRadius:999, fontWeight:700 }}>Resolved</span>
                        <button onClick={() => handleDeleteComment(c.id)} style={{ marginLeft:"auto", width:20, height:20, borderRadius:5, border:"none", background:"#fef2f2", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                          <Trash2 size={9} style={{ color:"#ef4444" }}/>
                        </button>
                      </div>
                      <p style={{ fontSize:12, color:"#94a3b8", lineHeight:1.5 }}>{c.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analytics panel */}
        {panel==="analytics" && (
          <div style={{ flex:1, overflowY:"auto", padding:"14px" }}>
            <p style={{ fontSize:11, fontWeight:800, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:14 }}>Document Stats</p>
            {[
              { label:"Word Count",    value: wordCount.toString() },
              { label:"Characters",    value: (editorRef.current?.innerText?.length||0).toString() },
              { label:"Comments",      value: comments.length.toString() },
              { label:"Unresolved",    value: comments.filter(c=>!c.resolved).length.toString() },
              { label:"Collaborators", value: "3" },
              { label:"Last Edited",   value: "Just now" },
            ].map(s => (
              <div key={s.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #f8fafc" }}>
                <span style={{ fontSize:13, color:"#64748b" }}>{s.label}</span>
                <span style={{ fontSize:13, fontWeight:800, color:"#0f172a" }}>{s.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .panel-toggle-btn { display: flex; }
        @media (min-width: 768px) { .panel-toggle-btn { display: none !important; } }
        .editor-panel { display: none; }
        @media (min-width: 768px) { .editor-panel { display: flex !important; flex-direction: column; } }
        .editor-panel.panel-open { display: flex !important; flex-direction: column; }
        [contenteditable] h1 { font-size:28px; font-weight:900; color:#0f172a; margin-bottom:12px; }
        [contenteditable] h2 { font-size:22px; font-weight:800; color:#1e293b; margin-bottom:10px; }
        [contenteditable] h3 { font-size:18px; font-weight:700; color:#1e293b; margin-bottom:8px; }
        [contenteditable] p  { margin-bottom:12px; }
        [contenteditable] ul { padding-left:20px; margin-bottom:12px; }
        [contenteditable] blockquote { border-left:4px solid #2563eb; padding-left:16px; color:#475569; margin-bottom:12px; }
        [contenteditable]:focus { outline: none; }
      `}</style>
    </div>
  );
}
