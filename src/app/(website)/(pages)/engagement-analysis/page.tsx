"use client";

import Link from "next/link";

export default function EngagementAnalysisPage() {
  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Hashtag Analysis", href: "/hashtag-analysis" },
    { name: "Topic Analysis", href: "/topic-analysis" },
    { name: "Engagement Analysis", href: "/engagement-analysis" },
    { name: "Content Performance", href: "/content-performance" },
    { name: "Trend Detection", href: "/trend-detection" },
    { name: "Content Recommendations", href: "/content-recommendations" },
    { name: "Posting Strategy", href: "/posting-strategy" },
    { name: "Content Calendar", href: "/content-calendar" },
    { name: "Reports", href: "/reports" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-slate-950 p-5 text-white md:min-h-screen md:w-64">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold">
            S
          </div>
          <div>
            <h2 className="font-bold">SocialIQ</h2>
            <p className="text-xs text-slate-400">Intelligence Platform</p>
          </div>
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          ANALYTICS
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                item.href === "/engagement-analysis"
                  ? "bg-violet-600 font-semibold text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-violet-600">
              WORKSPACE / ANALYTICS
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">
              Engagement Analysis
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Understand audience interactions, engagement patterns, likes,
              comments, shares and content response.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Export / Print
          </button>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Total Engagement", icon: "♡" },
            { title: "Engagement Rate", icon: "↗" },
            { title: "Audience Interactions", icon: "◎" },
            { title: "Top Performing Posts", icon: "▤" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600">
                  {item.icon}
                </span>
              </div>
              <div className="mt-5 h-8 text-2xl font-semibold text-slate-300">
                —
              </div>
              <p className="mt-2 text-xs text-slate-400">
                No data available
              </p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-slate-900">
              Engagement Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Interaction trends over time
            </p>

            <div className="mt-6 flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
              <div className="text-center">
                <span className="text-3xl text-violet-300">⌁</span>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  No analytics to display
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Engagement charts will appear here when data is available.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-slate-900">
              Interaction Breakdown
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Likes, comments, shares and saves
            </p>

            <div className="mt-6 flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
              <div className="text-center">
                <span className="text-3xl text-violet-300">◉</span>
                <p className="mt-2 text-sm font-medium text-slate-500">
                  No interaction data
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Your breakdown will appear here when records are available.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <h2 className="font-bold text-slate-900">
              Engagement Details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Detailed performance of your content
            </p>
          </div>

          <div className="p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-400">
              ▤
            </div>
            <h3 className="mt-4 font-semibold text-slate-700">
              No engagement records yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Available engagement records will be listed here.
            </p>
          </div>
        </section>

        <footer className="py-7 text-center text-xs text-slate-400">
          © 2026 SocialIQ Intelligence Platform
        </footer>
      </main>
    </div>
  );
}