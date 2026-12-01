import Link from "next/link";

const navigation = [
  { label: "Home", href: "/", icon: "⌂", active: true },
  { label: "About", href: "/about", icon: "ⓘ" },
  { label: "Account Analysis", href: "/account-analysis", icon: "◉" },
  { label: "Content Analysis", href: "/content-analysis", icon: "▤" },
  { label: "Competitor Analysis", href: "/competitor-analysis", icon: "♧" },
  { label: "Hashtag Analysis", href: "/hashtag-analysis", icon: "#" },
  { label: "Topic Analysis", href: "/topic-analysis", icon: "◎" },
  { label: "Engagement Analysis", href: "/engagement-analysis", icon: "♡" },
  { label: "Content Performance", href: "/content-performance", icon: "↗" },
  { label: "Trend Detection", href: "/trend-detection", icon: "⌁" },
  { label: "Content Recommendations", href: "/content-recommendations", icon: "✧" },
  { label: "Posting Strategy", href: "/posting-strategy", icon: "◷" },
  { label: "Content Calendar", href: "/content-calendar", icon: "▦" },
  { label: "Reports", href: "/reports", icon: "▧" },
];

const metrics = [
  { title: "Total Followers", icon: "♙", color: "bg-violet-100 text-violet-700" },
  { title: "Total Posts", icon: "▤", color: "bg-blue-100 text-blue-700" },
  { title: "Engagement", icon: "♡", color: "bg-pink-100 text-pink-700" },
  { title: "Scheduled Posts", icon: "◷", color: "bg-amber-100 text-amber-700" },
];

const analysisLinks = [
  {
    title: "Account Analysis",
    description: "Explore your account overview and audience metrics.",
    href: "/account-analysis",
    icon: "◉",
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Content Performance",
    description: "Review content results when analytics are available.",
    href: "/content-performance",
    icon: "↗",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Trend Detection",
    description: "Explore emerging trends using available data.",
    href: "/trend-detection",
    icon: "⌁",
    color: "bg-pink-100 text-pink-700",
  },
  {
    title: "Content Calendar",
    description: "Organize and plan your upcoming posts.",
    href: "/content-calendar",
    icon: "▦",
    color: "bg-amber-100 text-amber-700",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-[255px] shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
          <Link href="/" className="flex items-center gap-3 border-b border-slate-100 px-5 py-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-xl font-bold text-white shadow-lg shadow-violet-200">
              S
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900">
                SocialSphere
              </h1>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Intelligence Platform
              </p>
            </div>
          </Link>

          <div className="px-4 pt-6">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Workspace
            </p>
            <nav className="space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium transition ${
                    item.active
                      ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                      : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                  }`}
                >
                  <span className="w-5 text-center text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-4">
            <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-4">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg text-violet-700 shadow-sm">
                ✦
              </div>
              <p className="text-sm font-bold text-slate-800">Your insights, in one place</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Connect your social data when you are ready to start analyzing.
              </p>
              <Link
                href="/account-analysis"
                className="mt-3 inline-flex text-xs font-bold text-violet-700 hover:text-violet-900"
              >
                Explore analysis →
              </Link>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">
          {/* Top bar */}
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-md sm:px-7 lg:px-9">
            <div>
              <p className="text-xs font-medium text-slate-400">Workspace / Overview</p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                Dashboard
              </h2>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/reports"
                className="hidden rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-violet-300 hover:text-violet-700 sm:inline-flex"
              >
                View Reports
              </Link>
              <Link
                href="/content-calendar"
                className="rounded-xl bg-violet-600 px-3 py-2.5 text-xs font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 sm:px-4"
              >
                + Plan Content
              </Link>
            </div>
          </header>

          <div className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-7 lg:p-9">
            {/* Welcome hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#4f35b9] via-[#6848d8] to-[#8871f0] p-6 text-white shadow-xl shadow-violet-200/60 sm:p-9">
              <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />
              <div className="pointer-events-none absolute right-36 top-20 h-28 w-28 rounded-full bg-white/5 blur-xl" />
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-violet-50">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  SOCIAL MEDIA INTELLIGENCE
                </span>
                <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  Welcome to your
                  <br className="hidden sm:block" /> analytics workspace.
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
                  Manage your content, explore performance insights, discover trends,
                  and plan your social media strategy from one workspace.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/account-analysis"
                    className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 shadow-sm transition hover:bg-violet-50"
                  >
                    Explore Analytics →
                  </Link>
                  <Link
                    href="/about"
                    className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    About Platform
                  </Link>
                </div>
              </div>
              <div className="relative z-10 mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs text-violet-100 sm:absolute sm:bottom-8 sm:right-8 sm:mt-0 sm:border-0 sm:pt-0">
                <span>✓ Account insights</span>
                <span>✓ Content planning</span>
                <span>✓ Reporting tools</span>
              </div>
            </section>

            {/* Metrics */}
            <section>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Performance Overview</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Your social media metrics will appear here when real data is available.
                  </p>
                </div>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-500">
                  Awaiting data
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => (
                  <div
                    key={metric.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-500">{metric.title}</span>
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${metric.color}`}>
                        {metric.icon}
                      </span>
                    </div>
                    <div className="mt-5 flex items-end justify-between">
                      <span className="text-3xl font-extrabold tracking-tight text-slate-300">—</span>
                      <span className="text-[11px] text-slate-400">No data yet</span>
                    </div>
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-1/4 rounded-full bg-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Analytics area */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-extrabold text-slate-900">Analytics Overview</h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Performance trends will be displayed when analytics are available.
                    </p>
                  </div>
                  <select
                    aria-label="Analytics period"
                    defaultValue="30"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:border-violet-400"
                  >
                    <option value="7">Last 7 days</option>
                    <option value="30">Last 30 days</option>
                    <option value="90">Last 90 days</option>
                  </select>
                </div>

                <div className="mt-6 flex min-h-[235px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-violet-400 shadow-sm">
                    ↗
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-700">No analytics available</h3>
                  <p className="mt-2 max-w-sm text-xs leading-5 text-slate-400">
                    Charts will appear here after actual social media analytics have
                    been retrieved. No sample data is being displayed.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-extrabold text-slate-900">Platform Breakdown</h2>
                <p className="mt-1 text-xs text-slate-500">Account activity by platform</p>

                <div className="mt-6 flex min-h-[235px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-slate-200 text-xl text-slate-400">
                    ◉
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-700">Nothing to display yet</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-400">
                    Platform statistics will appear when real account data is available.
                  </p>
                </div>
              </div>
            </section>

            {/* Quick access */}
            <section>
              <div className="mb-4">
                <h2 className="text-lg font-extrabold text-slate-900">Explore Your Workspace</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Open a tool to continue working on your social media strategy.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {analysisLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${item.color}`}>
                        {item.icon}
                      </span>
                      <span className="text-lg text-slate-300 transition group-hover:translate-x-1 group-hover:text-violet-600">
                        →
                      </span>
                    </div>
                    <h3 className="mt-5 text-sm font-bold text-slate-800">{item.title}</h3>
                    <p className="mt-2 min-h-[40px] text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-block text-xs font-bold text-violet-700">
                      Open section →
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Bottom section */}
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                    ▦
                  </span>
                  <div>
                    <h2 className="font-extrabold text-slate-900">Content Calendar</h2>
                    <p className="mt-1 text-xs text-slate-500">Organize your upcoming content</p>
                  </div>
                </div>
                <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center">
                  <p className="text-sm font-semibold text-slate-600">Your content plan starts here</p>
                  <p className="mt-1 text-xs text-slate-400">
                    No calendar activity is shown on this dashboard yet.
                  </p>
                </div>
                <Link
                  href="/content-calendar"
                  className="mt-4 inline-flex text-xs font-bold text-violet-700 hover:text-violet-900"
                >
                  Open Content Calendar →
                </Link>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg text-emerald-600">
                    ▧
                  </span>
                  <div>
                    <h2 className="font-extrabold text-slate-900">Reports & Insights</h2>
                    <p className="mt-1 text-xs text-slate-500">Access your reporting workspace</p>
                  </div>
                </div>
                <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center">
                  <p className="text-sm font-semibold text-slate-600">No reports generated yet</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Reports can be prepared when actual analytics data is available.
                  </p>
                </div>
                <Link
                  href="/reports"
                  className="mt-4 inline-flex text-xs font-bold text-violet-700 hover:text-violet-900"
                >
                  Open Reports →
                </Link>
              </div>
            </section>

            <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
              SocialSphere Intelligence Platform · Social media insights and content planning
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}