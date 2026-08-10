import { useNavigate } from "react-router-dom";
import { Home, HelpCircle } from "lucide-react";

export default function NotFoundPage() {
  const nav = useNavigate();
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f0f4ff 0%, #f8fafc 100%)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }}>
      <div style={{ textAlign: "center", maxWidth: 460 }}>

        {/* Icon box */}
        <div style={{
          width: 96, height: 96, margin: "0 auto 28px",
          background: "white", borderRadius: 28,
          border: "1.5px solid #e0e7ff",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 32px rgba(37,99,235,0.12)",
        }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 2v6h6M9.5 12.5l5 5M14.5 12.5l-5 5" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>

        {/* 404 number */}
        <p style={{
          fontSize: 88, fontWeight: 900, color: "#2563eb",
          letterSpacing: "-4px", lineHeight: 1, marginBottom: 8,
          background: "linear-gradient(135deg, #2563eb, #4338ca)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>404</p>

        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a", marginBottom: 12 }}>
          Page Misplaced
        </h1>
        <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.7, marginBottom: 36 }}>
          We've searched through every folder and digital drawer, but we couldn't find the page you're looking for.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button className="btn-primary" onClick={() => nav("/dashboard")} style={{ height: 50, padding: "0 28px", borderRadius: 999, fontSize: 15 }}>
            <Home size={17} /> Return Home
          </button>
          <button className="btn-secondary" onClick={() => nav("/settings")} style={{ height: 50, padding: "0 28px", borderRadius: 999, fontSize: 15 }}>
            <HelpCircle size={17} /> Help Center
          </button>
        </div>
      </div>
    </div>
  );
}
