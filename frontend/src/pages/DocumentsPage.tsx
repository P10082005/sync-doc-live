import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Plus, Search, Trash2, AlertCircle } from "lucide-react";
import { documentsApi, type DocumentRecord } from "../lib/api";

const dateLabel = (value: string) => new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

export default function DocumentsPage() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      setDocuments(await documentsApi.list());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load documents");
    } finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, []);
  const visible = documents.filter((doc) => doc.title.toLowerCase().includes(query.toLowerCase()));

  const remove = async (id: string, title: string) => {
    if (!window.confirm(`Delete “${title}”? This cannot be undone.`)) return;
    try {
      await documentsApi.remove(id);
      setDocuments((current) => current.filter((doc) => doc._id !== id));
    } catch (err) { setError(err instanceof Error ? err.message : "Could not delete document"); }
  };

  return <div className="page-wrapper">
    <div className="page-header">
      <div><h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>My Documents</h1><p style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>{documents.length} saved document{documents.length === 1 ? "" : "s"}</p></div>
      <button className="btn-primary" onClick={() => navigate("/editor/new")} style={{ height: 42, borderRadius: 999, fontSize: 13, padding: "0 16px" }}><Plus size={15}/> New Document</button>
    </div>
    <div className="documents-toolbar"><div style={{ display:"flex", alignItems:"center", gap:8, height:36, padding:"0 12px", background:"white", border:"1.5px solid #e2e8f0", borderRadius:999, maxWidth:300, width:"100%" }}><Search size={14} color="#94a3b8"/><input aria-label="Search documents" placeholder="Search documents…" value={query} onChange={(event) => setQuery(event.target.value)} style={{ flex:1, border:0, outline:0, fontSize:13 }}/></div></div>
    {error && <div style={{ display:"flex", gap:8, color:"#b91c1c", background:"#fef2f2", padding:12, borderRadius:10, marginBottom:16 }}><AlertCircle size={18}/><span>{error}. Check the API and development key, then refresh.</span></div>}
    {loading ? <p style={{ color:"#64748b" }}>Loading documents…</p> : <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
      {visible.map((doc) => <article key={doc._id} style={{ background:"white", border:"1px solid #e2e8f0", borderRadius:16, padding:16, cursor:"pointer" }} onClick={() => navigate(`/editor/${doc._id}`)}>
        <FileText size={24} color="#2563eb"/><h2 style={{ fontSize:15, margin:"14px 0 6px", color:"#1e293b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{doc.title}</h2><p style={{ fontSize:11, color:"#94a3b8" }}>Updated {dateLabel(doc.updatedAt)}</p>
        <button aria-label={`Delete ${doc.title}`} onClick={(event) => { event.stopPropagation(); void remove(doc._id, doc.title); }} style={{ marginTop:14, border:0, background:"transparent", color:"#ef4444", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:12 }}><Trash2 size={14}/> Delete</button>
      </article>)}
      {!visible.length && <p style={{ color:"#64748b" }}>{documents.length ? "No documents match your search." : "No documents yet. Create your first one."}</p>}
    </div>}
  </div>;
}
