import { useState } from "react";
import { Settings, Users, CreditCard, Shield, Code2, Save, Camera, Bell, Globe } from "lucide-react";

const tabs = [
  { id: "general",  icon: Settings,   label: "General"            },
  { id: "members",  icon: Users,      label: "Members"            },
  { id: "billing",  icon: CreditCard, label: "Billing"            },
  { id: "security", icon: Shield,     label: "Security"           },
  { id: "api",      icon: Code2,      label: "API & Integrations" },
];

function Toggle({ on, toggle }: { on: boolean; toggle: () => void }) {
  return (
    <button onClick={toggle} style={{ position: "relative", width: 46, height: 25, borderRadius: 999, background: on ? "#2563eb" : "#e2e8f0", border: "none", cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}>
      <span style={{ position: "absolute", top: 3, left: on ? 23 : 3, width: 19, height: 19, borderRadius: "50%", background: "white", boxShadow: "0 1px 4px rgba(0,0,0,0.18)", transition: "left 0.2s" }} />
    </button>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "white", borderRadius: 18, border: "1.5px solid #f1f5f9", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
      {children}
    </div>
  );
}

function FieldRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1e293b", marginBottom: 4 }}>{label}</label>
      {desc && <p style={{ fontSize: 12, color: "#94a3b8", marginBottom: 7 }}>{desc}</p>}
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const [active, setActive] = useState("general");
  const [twoFA, setTwoFA]   = useState(true);
  const [sso, setSso]       = useState(false);
  const [notifs, setNotifs] = useState(true);
  const [name, setName]     = useState("Enterprise Workspace");
  const [url, setUrl]       = useState("enterprise-corp");
  const [navOpen, setNavOpen] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: "100%", height: 46, padding: "0 14px",
    background: "#f8fafc", border: "1.5px solid #e2e8f0",
    borderRadius: 11, fontSize: 14, color: "#0f172a",
    outline: "none", transition: "all 0.15s",
  };

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.4px" }}>Workspace Settings</h1>
        <p style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Configure your workspace identity, security, and billing preferences.</p>
      </div>

      {/* Mobile tab selector */}
      <div style={{ marginBottom: 16 }} className="settings-mobile-select">
        <button
          onClick={() => setNavOpen(!navOpen)}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "12px 16px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#1e293b", cursor: "pointer" }}>
          <span>{tabs.find(t => t.id === active)?.label}</span>
          <span style={{ fontSize: 12, color: "#94a3b8" }}>▾</span>
        </button>
        {navOpen && (
          <div style={{ position: "absolute", zIndex: 30, background: "white", border: "1.5px solid #e2e8f0", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.1)", overflow: "hidden", marginTop: 4, width: "calc(100% - 32px)" }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => { setActive(t.id); setNavOpen(false); }}
                style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "12px 16px", background: active === t.id ? "#eff6ff" : "white", border: "none", fontSize: 14, fontWeight: 600, color: active === t.id ? "#2563eb" : "#475569", cursor: "pointer", textAlign: "left" }}>
                <t.icon size={15} style={{ color: active === t.id ? "#2563eb" : "#94a3b8" }} />
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="settings-layout" style={{ position: "relative" }}>

        {/* Left nav — desktop only */}
        <div className="settings-nav-col">
          <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 16 }} className="settings-desktop-nav">
            {tabs.map(({ id, icon: Icon, label }) => (
              <button key={id} onClick={() => setActive(id)}
                style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 11, border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer", textAlign: "left", background: active === id ? "#eff6ff" : "transparent", color: active === id ? "#2563eb" : "#475569", transition: "all 0.15s" }}
                onMouseEnter={e => { if (active !== id) e.currentTarget.style.background = "#f8fafc"; }}
                onMouseLeave={e => { if (active !== id) e.currentTarget.style.background = "transparent"; }}>
                <Icon size={15} style={{ color: active === id ? "#2563eb" : "#94a3b8", flexShrink: 0 }} />
                {label}
              </button>
            ))}
          </div>

          <div style={{ background: "white", borderRadius: 16, border: "1.5px solid #f1f5f9", padding: "16px 14px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }} className="settings-desktop-nav">
            <p style={{ fontSize: 11, fontWeight: 800, color: "#1e293b", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.06em" }}>Workspace Usage</p>
            {[
              { label: "Storage", value: "82%",  bar: 82, barColor: "#2563eb", sub: "41.2 GB of 50 GB" },
              { label: "Seats",   value: "14/20", bar: 70, barColor: "#22c55e", sub: "" },
            ].map(({ label, value, bar, barColor, sub }) => (
              <div key={label} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: "#64748b" }}>{label}</span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: barColor }}>{value}</span>
                </div>
                <div style={{ height: 6, background: "#f1f5f9", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${bar}%`, background: barColor, borderRadius: 999 }} />
                </div>
                {sub && <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 3 }}>{sub}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>

          {active === "general" && (
            <>
              <Card>
                <h2 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", marginBottom: 18 }}>General Information</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 200 }}>
                      <FieldRow label="Workspace Name">
                        <input value={name} onChange={e => setName(e.target.value)} style={inputStyle}
                          onFocus={e => { e.target.style.borderColor = "#2563eb"; e.target.style.background = "white"; }}
                          onBlur={e => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#f8fafc"; }} />
                      </FieldRow>
                      <FieldRow label="Workspace URL" desc="Your workspace's unique URL on SyncDoc">
                        <div style={{ display: "flex", height: 46, border: "1.5px solid #e2e8f0", borderRadius: 11, overflow: "hidden", background: "#f8fafc" }}>
                          <span style={{ display: "flex", alignItems: "center", padding: "0 12px", background: "#f1f5f9", borderRight: "1.5px solid #e2e8f0", fontSize: 12, color: "#64748b", flexShrink: 0, whiteSpace: "nowrap" }}>
                            <Globe size={12} style={{ marginRight: 4, color: "#94a3b8" }} />syncdoc.io/
                          </span>
                          <input value={url} onChange={e => setUrl(e.target.value)} style={{ flex: 1, padding: "0 12px", fontSize: 13, color: "#0f172a", background: "transparent", border: "none", outline: "none", minWidth: 0 }} />
                        </div>
                      </FieldRow>
                    </div>
                    <div style={{ flexShrink: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", marginBottom: 7 }}>Workspace Logo</p>
                      <div style={{ width: 100, height: 100, border: "2px dashed #e2e8f0", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer", transition: "all 0.15s" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#93c5fd"; (e.currentTarget as HTMLDivElement).style.background = "#eff6ff"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#e2e8f0"; (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#2563eb,#4338ca)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span style={{ fontSize: 14, fontWeight: 900, color: "white" }}>EW</span>
                        </div>
                        <Camera size={13} style={{ color: "#94a3b8" }} />
                        <p style={{ fontSize: 9, color: "#94a3b8", textAlign: "center", lineHeight: 1.4 }}>512×512px</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                  <h2 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>Security &amp; Access</h2>
                  <span style={{ fontSize: 10, fontWeight: 800, background: "#dcfce7", color: "#16a34a", padding: "3px 10px", borderRadius: 999, textTransform: "uppercase", letterSpacing: "0.06em" }}>Enhanced</span>
                </div>
                {[
                  { icon: Shield, iconBg: "#eff6ff", iconColor: "#2563eb", title: "Two-Factor Auth (2FA)", desc: "Enforce 2FA for all workspace members.", val: twoFA, set: setTwoFA },
                  { icon: Code2,  iconBg: "#f5f3ff", iconColor: "#7c3aed", title: "SAML SSO",              desc: "Connect Okta, Azure AD, or Google Workspace.", val: sso, set: setSso },
                  { icon: Bell,   iconBg: "#fff7ed", iconColor: "#ea580c", title: "Email Notifications",   desc: "Receive alerts for document activity.", val: notifs, set: setNotifs },
                ].map(({ icon: Icon, iconBg, iconColor, title, desc, val, set }, i, arr) => (
                  <div key={title} style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0", borderBottom: i < arr.length - 1 ? "1px solid #f8fafc" : "none" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 11, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={17} style={{ color: iconColor }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{title}</p>
                      <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{desc}</p>
                    </div>
                    <Toggle on={val} toggle={() => set(!val)} />
                  </div>
                ))}
              </Card>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="btn-primary" style={{ height: 44, borderRadius: 999, fontSize: 13 }}><Save size={14} /> Save Changes</button>
                <button className="btn-secondary" style={{ height: 44, borderRadius: 999, fontSize: 13 }}>Discard</button>
              </div>
            </>
          )}

          {active !== "general" && (
            <Card>
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                {(() => {
                  const t = tabs.find(t => t.id === active);
                  const Icon = t?.icon || Settings;
                  return (
                    <>
                      <div style={{ width: 52, height: 52, background: "#f1f5f9", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                        <Icon size={22} style={{ color: "#94a3b8" }} />
                      </div>
                      <p style={{ fontSize: 17, fontWeight: 800, color: "#1e293b", textTransform: "capitalize" }}>{active} Settings</p>
                      <p style={{ fontSize: 13, color: "#94a3b8", marginTop: 7 }}>This section is coming soon.</p>
                    </>
                  );
                })()}
              </div>
            </Card>
          )}
        </div>
      </div>

      <style>{`
        .settings-mobile-select { display: block; position: relative; }
        .settings-desktop-nav { display: flex !important; flex-direction: column; }
        @media (min-width: 900px) {
          .settings-mobile-select { display: none !important; }
        }
        @media (max-width: 899px) {
          .settings-desktop-nav { display: none !important; }
        }
      `}</style>
    </div>
  );
}
