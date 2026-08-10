import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../lib/api";
import {
  Mail, Lock, Eye, EyeOff, User,
  ArrowRight, CheckCircle, Zap, Shield, Users,
} from "lucide-react";

/* ─── App mockup card used in the left panel ────────────────────────────── */
function AppMockup() {
  return (
    <div
      className="w-full rounded-3xl overflow-hidden shadow-2xl"
      style={{ background: "white", border: "1px solid rgba(255,255,255,0.3)" }}
    >
      {/* Topbar */}
      <div style={{ background: "#f1f5f9", borderBottom: "1px solid #e2e8f0" }}
        className="flex items-center gap-3 px-4 py-3">
        <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
          <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
            <rect x="3" y="2" width="10" height="13" rx="2" stroke="white" strokeWidth="2.5"/>
            <path d="M8 15v2.5h7a2 2 0 002-2V7" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="text-xs font-extrabold text-gray-700 tracking-tight">SyncDoc</span>
        <div className="flex-1 h-5 rounded-lg mx-2" style={{ background: "#e2e8f0" }} />
        <div className="flex gap-1.5">
          {["#818cf8", "#f472b6", "#fbbf24"].map((c, i) => (
            <div key={i} className="w-5 h-5 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex" style={{ height: 192 }}>
        {/* Mini sidebar */}
        <div className="w-28 p-3 flex flex-col gap-1.5 shrink-0" style={{ background: "#f8fafc", borderRight: "1px solid #e2e8f0" }}>
          {[
            { label: "Documents", active: true },
            { label: "Folders" },
            { label: "Starred" },
            { label: "Trash" },
          ].map(({ label, active }) => (
            <div key={label}
              className="text-[10px] font-semibold px-2.5 py-2 rounded-xl"
              style={{ background: active ? "#2563eb" : "transparent", color: active ? "white" : "#94a3b8" }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Doc grid */}
        <div className="flex-1 p-3.5">
          <p className="text-[9px] font-extrabold tracking-widest mb-3" style={{ color: "#94a3b8" }}>RECENT DOCUMENTS</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { title: "Q4 Strategy",  tag: "SHARED", bg: "#eff6ff", dot: "#3b82f6" },
              { title: "Brand Assets", tag: "DRAFT",  bg: "#fdf4ff", dot: "#a855f7" },
              { title: "Tech Specs",   tag: "",        bg: "#f0fdf4", dot: "#22c55e" },
              { title: "Hiring Plan",  tag: "NEW",    bg: "#fff7ed", dot: "#f97316" },
            ].map((d) => (
              <div key={d.title} className="rounded-xl p-2.5" style={{ background: d.bg }}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.dot }} />
                  {d.tag && (
                    <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded-full"
                      style={{ background: "white", color: "#64748b" }}>
                      {d.tag}
                    </span>
                  )}
                </div>
                <p className="text-[10px] font-bold" style={{ color: "#1e293b" }}>{d.title}</p>
                <p className="text-[9px] mt-0.5" style={{ color: "#94a3b8" }}>Edited 2h ago</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mini chart bar */}
      <div className="px-4 pb-4 pt-3" style={{ borderTop: "1px solid #f1f5f9" }}>
        <div className="flex items-end gap-1" style={{ height: 32 }}>
          {[38, 62, 44, 90, 55, 72, 48].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${h}%`, background: i === 3 ? "#2563eb" : "#bfdbfe" }}
            />
          ))}
        </div>
        <p className="text-[9px] font-semibold mt-1.5" style={{ color: "#94a3b8" }}>DOCUMENT ACTIVITY · LAST 7 DAYS</p>
      </div>
    </div>
  );
}

/* ─── Left panel ────────────────────────────────────────────────────────── */
function LeftPanel() {
  return (
    <div
      className="hidden lg:flex shrink-0 flex-col items-center justify-center relative overflow-hidden"
      style={{
        width: "50%",
        minHeight: "100vh",
        background: "linear-gradient(145deg, #1e3a8a 0%, #2563eb 50%, #4338ca 100%)",
      }}
    >
      {/* Deco blobs */}
      <div className="absolute rounded-full pointer-events-none"
        style={{ width: 520, height: 520, background: "rgba(255,255,255,0.06)", top: -180, right: -140 }} />
      <div className="absolute rounded-full pointer-events-none"
        style={{ width: 380, height: 380, background: "rgba(255,255,255,0.06)", bottom: -100, left: -100 }} />

      <div className="relative z-10 flex flex-col gap-8 px-12" style={{ maxWidth: 500, width: "100%" }}>

        {/* Trust badge */}
        <div className="inline-flex items-center gap-2 self-start rounded-full px-4 py-2"
          style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.22)" }}>
          <Zap size={13} className="text-yellow-300 fill-yellow-300" />
          <span className="text-white text-xs font-semibold">Trusted by 10,000+ teams worldwide</span>
        </div>

        {/* Headline */}
        <div>
          <h2 className="text-white font-extrabold leading-tight" style={{ fontSize: 42 }}>
            Documents that<br />work as hard<br />as you do.
          </h2>
          <p className="mt-4 leading-relaxed" style={{ color: "rgba(219,234,254,0.85)", fontSize: 16 }}>
            Real-time collaboration, version history, and enterprise-grade security — all in one place.
          </p>
        </div>

        {/* App mockup */}
        <AppMockup />

        {/* Feature pills */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Zap,    label: "Real-time sync" },
            { icon: Shield, label: "Enterprise SSO" },
            { icon: Users,  label: "Team collab"    },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-2xl p-4 text-center"
              style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)" }}>
              <Icon size={22} style={{ color: "#93c5fd", margin: "0 auto 8px" }} />
              <p className="font-semibold" style={{ color: "rgba(255,255,255,0.85)", fontSize: 12 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Reusable input field ──────────────────────────────────────────────── */
function InputField({
  label,
  labelRight,
  icon: Icon,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
  endAdornment,
}: {
  label: string;
  labelRight?: React.ReactNode;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  type?: string;
  placeholder: string;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  endAdornment?: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <label style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{label}</label>
        {labelRight}
      </div>
      <div style={{ position: "relative" }}>
        {/* Leading icon — absolutely centred vertically */}
        <span
          style={{
            position: "absolute",
            left: 16,
            top: 0,
            height: "100%",
            display: "flex",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <Icon size={17} style={{ color: "#94a3b8" }} />
        </span>

        <input
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          className="field-input"
          style={{ paddingRight: endAdornment ? 48 : 18 }}
        />

        {endAdornment && (
          <span
            style={{
              position: "absolute",
              right: 16,
              top: 0,
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            {endAdornment}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */
export default function LoginPage() {
  const navigate = useNavigate();
  const [tab, setTab]         = useState<"signin" | "register">("signin");
  const [showPw, setShowPw]   = useState(false);
  const [showCf, setShowCf]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formValues, setFormValues] = useState({ name: "", email: "demo@syncdoc.com", password: "demo123" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (tab === "register") {
        await authApi.register(formValues.name, formValues.email, formValues.password);
      } else {
        await authApi.login(formValues.email, formValues.password);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const EyeBtn = ({ show, toggle }: { show: boolean; toggle: () => void }) => (
    <button type="button" onClick={toggle}
      style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", color: "#94a3b8" }}
    >
      {show ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <LeftPanel />

      {/* ── Right panel ─────────────────────────────────────────────── */}
      <div style={{
        flex: 1,
        minHeight: "100vh",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 40px",
        overflowY: "auto",
      }}>
        <div style={{ width: "100%", maxWidth: 420 }}>

          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 36 }}>
            <div style={{
              width: 44, height: 44,
              background: "#2563eb",
              borderRadius: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 6px 20px rgba(37,99,235,0.35)",
              flexShrink: 0,
            }}>
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="2" width="10" height="13" rx="2" stroke="white" strokeWidth="2.2"/>
                <path d="M8 15v2.5h7a2 2 0 002-2V7" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontSize: 22, fontWeight: 900, color: "#0f172a", letterSpacing: "-0.5px" }}>SyncDoc</span>
          </div>

          {/* Heading */}
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", marginBottom: 8, letterSpacing: "-0.5px" }}>
              {tab === "signin" ? "Welcome back 👋" : "Get started free"}
            </h1>
            <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.6 }}>
              {tab === "signin"
                ? "Sign in to continue to your workspace."
                : "Create your account — no credit card needed."}
            </p>
          </div>

          {/* Tab switcher */}
          <div style={{
            display: "flex",
            background: "#f1f5f9",
            borderRadius: 999,
            padding: 5,
            gap: 4,
            marginBottom: 28,
          }}>
            {(["signin", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  height: 42,
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 700,
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: tab === t ? "white" : "transparent",
                  color: tab === t ? "#0f172a" : "#64748b",
                  boxShadow: tab === t ? "0 2px 8px rgba(0,0,0,0.10)" : "none",
                }}
              >
                {t === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {/* Social buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
            {[
              {
                label: "Google",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 18 18" style={{ flexShrink: 0 }}>
                    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
                    <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A9.01 9.01 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
                    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
                  </svg>
                ),
              },
              {
                label: "GitHub",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#1e293b" style={{ flexShrink: 0 }}>
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                ),
              },
            ].map(({ label, icon }) => (
              <button key={label} className="btn-secondary" style={{ height: 50, borderRadius: 999, fontSize: 14 }}>
                {icon}
                {label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
            <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500, whiteSpace: "nowrap" }}>
              or continue with email
            </span>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
          </div>

          {/* Fields */}
          <form onSubmit={submit}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

              {tab === "register" && (
                <InputField
                  label="Full Name"
                  icon={User}
                  placeholder="Alex Rivera"
                  required
                  value={formValues.name}
                  onChange={(value) => setFormValues((current) => ({ ...current, name: value }))}
                />
              )}

              <InputField
                label="Email Address"
                icon={Mail}
                type="email"
                placeholder="you@company.com"
                required
                value={formValues.email}
                onChange={(value) => setFormValues((current) => ({ ...current, email: value }))}
              />

              <InputField
                label="Password"
                icon={Lock}
                type={showPw ? "text" : "password"}
                placeholder="Enter your password"
                required
                value={formValues.password}
                onChange={(value) => setFormValues((current) => ({ ...current, password: value }))}
                labelRight={
                  tab === "signin" ? (
                    <button type="button"
                      style={{ fontSize: 13, fontWeight: 600, color: "#2563eb", background: "none", border: "none", cursor: "pointer" }}>
                      Forgot password?
                    </button>
                  ) : undefined
                }
                endAdornment={<EyeBtn show={showPw} toggle={() => setShowPw(!showPw)} />}
              />

              {tab === "register" && (
                <InputField
                  label="Confirm Password"
                  icon={Lock}
                  type={showCf ? "text" : "password"}
                  placeholder="Confirm your password"
                  endAdornment={<EyeBtn show={showCf} toggle={() => setShowCf(!showCf)} />}
                />
              )}
            </div>

            {error && <p role="alert" style={{ marginTop: 16, color: "#b91c1c", fontSize: 13 }}>{error}</p>}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: "100%", marginTop: 24, height: 54, borderRadius: 999, fontSize: 15 }}
            >
              {loading ? (
                <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="4"/>
                  <path fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              ) : (
                <>
                  {tab === "signin" ? "Sign In to Workspace" : "Create My Account"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Trust badges */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24, marginTop: 24 }}>
            {[
              { icon: CheckCircle, text: "SOC 2 certified" },
              { icon: Shield, text: "256-bit TLS" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#94a3b8" }}>
                <Icon size={14} style={{ color: "#22c55e", flexShrink: 0 }} />
                {text}
              </div>
            ))}
          </div>

          <p style={{ textAlign: "center", fontSize: 12, color: "#94a3b8", marginTop: 16 }}>
            By signing in you agree to our{" "}
            <a href="#" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>Terms</a>
            {" "}and{" "}
            <a href="#" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
