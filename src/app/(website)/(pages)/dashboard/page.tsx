import Link from "next/link";

const features = [
  { title: "Account Analysis", desc: "Understand your account and audience.", icon: "👤", href: "/account-analysis" },
  { title: "Content Analysis", desc: "Review your content quality.", icon: "📝", href: "/content-analysis" },
  { title: "Competitor Analysis", desc: "Explore competitors and opportunities.", icon: "🎯", href: "/competitor-analysis" },
  { title: "Hashtag Analysis", desc: "Discover relevant hashtags.", icon: "#️⃣", href: "/hashtag-analysis" },
  { title: "Topic Analysis", desc: "Explore topics in your niche.", icon: "💡", href: "/topic-analysis" },
  { title: "Engagement Analysis", desc: "Understand audience interactions.", icon: "💬", href: "/engagement-analysis" },
  { title: "Content Performance", desc: "Measure post performance.", icon: "📊", href: "/content-performance" },
  { title: "Trend Detection", desc: "Discover emerging trends.", icon: "🔥", href: "/trend-detection" },
  { title: "Content Recommendations", desc: "Find ideas for your next post.", icon: "✨", href: "/content-recommendations" },
  { title: "Posting Strategy", desc: "Plan a smarter posting schedule.", icon: "🗓️", href: "/posting-strategy" },
  { title: "Content Calendar", desc: "Organize your upcoming posts.", icon: "📅", href: "/content-calendar" },
  { title: "Reports", desc: "Review your performance reports.", icon: "📈", href: "/reports" },
];

const metrics = [
  { title: "Total Followers", icon: "👥", description: "Connect an account to view followers." },
  { title: "Total Posts", icon: "📝", description: "Your post data will appear here." },
  { title: "Engagement", icon: "💬", description: "Connect an account to view engagement." },
  { title: "Scheduled Posts", icon: "📅", description: "Your scheduled posts will appear here." },
];

const sidebarStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 12px",
  borderRadius: "8px",
  color: "#dbeafe",
  textDecoration: "none",
  fontSize: "13px",
  marginBottom: "3px",
};

export default function DashboardPage() {
  return (
    <div style={{ background: "#f3f6fc", minHeight: "100vh", color: "#172b4d", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <aside style={{ width: "235px", flexShrink: 0, background: "#10213e", color: "white", padding: "24px 14px" }}>
          <div style={{ fontSize: "20px", fontWeight: 800, padding: "0 9px" }}>
            <span style={{ color: "#60a5fa" }}>◢</span> Social Media
          </div>
          <div style={{ color: "#a9bad3", fontSize: "12px", margin: "5px 0 30px 32px" }}>
            Intelligence Platform
          </div>

          <p style={{ color: "#8196b7", fontSize: "10px", letterSpacing: "1.5px", paddingLeft: "10px" }}>WORKSPACE</p>
          <Link href="/dashboard" style={{ ...sidebarStyle, background: "#2456d8", color: "white" }}>▦ Dashboard</Link>

          <p style={{ color: "#8196b7", fontSize: "10px", letterSpacing: "1.2px", margin: "24px 0 10px", paddingLeft: "10px" }}>ANALYTICS & TOOLS</p>
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href} style={sidebarStyle}>
              <span>{feature.icon}</span>{feature.title}
            </Link>
          ))}

          <div style={{ borderTop: "1px solid #30415c", marginTop: "20px", paddingTop: "14px" }}>
            <Link href="/login" style={sidebarStyle}>↪ Login</Link>
            <Link href="/register" style={sidebarStyle}>＋ Register</Link>
          </div>
        </aside>

        <div style={{ flex: 1, minWidth: 0 }}>
          <header style={{ background: "white", padding: "18px 28px", borderBottom: "1px solid #e5eaf3", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "12px", color: "#7b8ba5" }}>Workspace / Overview</div>
              <div style={{ fontWeight: 700, marginTop: "5px" }}>Dashboard</div>
            </div>
            <Link href="/login" style={{ textDecoration: "none", background: "#e0eaff", color: "#1d4ed8", borderRadius: "9px", padding: "10px 14px", fontWeight: 700, fontSize: "12px" }}>
              Sign in
            </Link>
          </header>

          <main style={{ padding: "28px", maxWidth: "1600px", margin: "0 auto" }}>
            <section style={{ background: "linear-gradient(120deg, #10264b, #1d4ed8)", color: "white", borderRadius: "18px", padding: "30px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "620px" }}>
                <div style={{ color: "#bfdbfe", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>SOCIAL MEDIA INTELLIGENCE</div>
                <h1 style={{ fontSize: "clamp(25px, 3vw, 36px)", lineHeight: 1.2, margin: "13px 0" }}>Your Social Media, One Smart Workspace</h1>
                <p style={{ color: "#dbeafe", lineHeight: 1.8, fontSize: "14px" }}>
                  Connect your accounts to start understanding your content, audience, and performance.
                </p>
                <Link href="/login" style={{ display: "inline-block", background: "white", color: "#1d4ed8", padding: "12px 18px", borderRadius: "9px", textDecoration: "none", fontWeight: 700, fontSize: "13px", marginTop: "8px" }}>
                  Get Started →
                </Link>
              </div>
              <div style={{ fontSize: "68px", padding: "10px 20px" }}>📊</div>
            </section>

            <section style={{ marginTop: "30px" }}>
              <h2 style={{ fontSize: "21px", margin: "0 0 6px" }}>Performance Overview</h2>
              <p style={{ color: "#71819a", fontSize: "13px", margin: "0 0 16px" }}>
                Your personal metrics will appear after your social account is connected.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "15px" }}>
                {metrics.map((metric) => (
                  <div key={metric.title} style={{ background: "white", border: "1px solid #e5eaf3", borderRadius: "14px", padding: "20px", boxShadow: "0 3px 12px rgba(20,40,80,0.03)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "13px", color: "#71819a" }}>{metric.title}</span>
                      <span style={{ background: "#eff5ff", borderRadius: "9px", padding: "8px" }}>{metric.icon}</span>
                    </div>
                    <div style={{ fontSize: "23px", fontWeight: 700, margin: "18px 0 8px", color: "#94a3b8" }}>—</div>
                    <p style={{ fontSize: "11px", lineHeight: 1.6, color: "#8190a7", margin: 0 }}>{metric.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ marginTop: "28px", background: "white", border: "1px solid #e5eaf3", borderRadius: "16px", padding: "24px" }}>
              <h2 style={{ margin: "0 0 8px", fontSize: "20px" }}>Connect Your Social Accounts</h2>
              <p style={{ color: "#71819a", fontSize: "13px", lineHeight: 1.7 }}>
                Choose a platform to begin. Account connection and data access must be configured before real statistics can appear.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px", marginTop: "18px" }}>
                <div style={{ border: "1px solid #dbeafe", background: "#f8fbff", borderRadius: "12px", padding: "18px" }}>
                  <div style={{ fontSize: "25px" }}>in</div>
                  <h3 style={{ fontSize: "16px", margin: "10px 0 6px" }}>LinkedIn</h3>
                  <p style={{ color: "#71819a", fontSize: "12px", lineHeight: 1.6 }}>Connect LinkedIn after the authorized integration is configured.</p>
                  <span style={{ display: "inline-block", fontSize: "11px", fontWeight: 700, color: "#64748b", background: "#e2e8f0", borderRadius: "6px", padding: "7px 9px" }}>Not connected</span>
                </div>
                <div style={{ border: "1px solid #dbeafe", background: "#f8fbff", borderRadius: "12px", padding: "18px" }}>
                  <div style={{ fontSize: "25px" }}>f</div>
                  <h3 style={{ fontSize: "16px", margin: "10px 0 6px" }}>Facebook</h3>
                  <p style={{ color: "#71819a", fontSize: "12px", lineHeight: 1.6 }}>Connect Facebook after the authorized integration is configured.</p>
                  <span style={{ display: "inline-block", fontSize: "11px", fontWeight: 700, color: "#64748b", background: "#e2e8f0", borderRadius: "6px", padding: "7px 9px" }}>Not connected</span>
                </div>
              </div>
            </section>

            <section id="features" style={{ marginTop: "34px" }}>
              <h2 style={{ fontSize: "21px", margin: "0 0 6px" }}>Explore Your Features</h2>
              <p style={{ color: "#71819a", fontSize: "13px", margin: "0 0 18px" }}>Select a tool to explore its workspace.</p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
                {features.map((feature) => (
                  <Link key={feature.href} href={feature.href} style={{ background: "white", border: "1px solid #e5eaf3", borderRadius: "14px", padding: "21px", minHeight: "150px", textDecoration: "none", color: "#172b4d", display: "flex", flexDirection: "column", boxShadow: "0 3px 12px rgba(20,40,80,0.03)" }}>
                    <span style={{ background: "#eff5ff", width: "43px", height: "43px", display: "grid", placeItems: "center", borderRadius: "12px", fontSize: "21px" }}>{feature.icon}</span>
                    <h3 style={{ fontSize: "15px", margin: "16px 0 8px" }}>{feature.title}</h3>
                    <p style={{ fontSize: "12px", lineHeight: 1.7, color: "#71819a", margin: 0 }}>{feature.desc}</p>
                    <div style={{ color: "#2563eb", fontWeight: 700, fontSize: "12px", marginTop: "15px" }}>Open tool →</div>
                  </Link>
                ))}
              </div>
            </section>

            <footer style={{ borderTop: "1px solid #e1e8f2", marginTop: "35px", padding: "20px 0 5px", color: "#7b8ba5", fontSize: "11px", display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
              <span>© 2026 Social Media Intelligence Platform</span>
              <span>Smarter insights. Better decisions.</span>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}