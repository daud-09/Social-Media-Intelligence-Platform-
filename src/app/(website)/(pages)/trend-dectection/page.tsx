"use client";

import Link from "next/link";
import { useState } from "react";

export default function TrendDetectionPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Trends");

  const categories = [
    "All Trends",
    "Topics",
    "Hashtags",
    "Content Formats",
  ];

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Account Analysis", href: "/account-analysis" },
    { name: "Content Analysis", href: "/content-analysis" },
    { name: "Competitor Analysis", href: "/competitor-analysis" },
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
    <div className="min-h-screen bg-[#f5f4fb] text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-[#17132e] p-5 text-white md:min-h-screen md:w-64">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500 text-xl font-bold">
            S
          </div>
          <div>
            <h2 className="font-bold tracking-wide">SocialIQ</h2>
            <p className="text-xs text-violet-300">Social Intelligence</p>
          </div>
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
          MAIN MENU
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                item.href === "/trend-detection"
                  ? "bg-fuchsia-500 text-white shadow-lg shadow-fuchsia-950/30"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm font-semibold">Trend Intelligence</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Monitor emerging patterns and changes across social media.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#292052] via-[#49318a] to-[#8b3fc4] p-6 text-white sm:p-9">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200">
              SOCIAL MEDIA INTELLIGENCE / DISCOVERY
            </p>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
              Trend Detection
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100">
              Discover emerging conversations, identify changing audience
              interests and explore social media trend patterns.
            </p>

            <div className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search trends, topics or keywords..."
                className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-violet-200 focus:border-white/60"
              />
              <button
                onClick={() => {
                  if (search.trim()) {
                    setCategory("All Trends");
                  }
                }}
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-violet-800 transition hover:bg-violet-100"
              >
                Search Trends
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-fuchsia-400/10 blur-2xl" />
        </header>

        <section className="mt-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Explore Trends
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Browse different trend categories.
              </p>
            </div>

            <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
              Awaiting analytics data
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${
                  category === item
                    ? "bg-[#302052] text-white shadow-md"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Emerging Trends", icon: "↗" },
            { title: "Trending Topics", icon: "◎" },
            { title: "Popular Hashtags", icon: "#" },
            { title: "Trend Momentum", icon: "⌁" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">
                  {item.title}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-xl font-semibold text-violet-700">
                  {item.icon}
                </span>
              </div>
              <p className="mt-5 text-3xl font-bold text-slate-300">—</p>
              <p className="mt-2 text-xs text-slate-400">
                No data available
              </p>
            </div>
          ))}
        </section>

        <section className="mt-7 grid gap-6 xl:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Trend Activity Timeline
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Track how trends evolve over time.
                </p>
              </div>
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-500">
                No timeline data
              </span>
            </div>

            <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-violet-200 bg-violet-50/40 p-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-violet-400 shadow-sm">
                ↗
              </div>
              <h3 className="mt-4 font-semibold text-slate-700">
                Trend timeline is empty
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Trend activity and growth patterns will appear here when
                actual analytics data becomes available.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
            <h2 className="font-bold text-slate-900">
              Trend Distribution
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Breakdown by trend category.
            </p>

            <div className="mt-6 flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-violet-200 bg-violet-50/40 p-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-violet-100 text-2xl text-violet-400">
                ◉
              </div>
              <p className="mt-4 font-semibold text-slate-700">
                No trends detected
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Category distribution will be calculated from available data.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="font-bold text-slate-900">
                Trend Discovery Results
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {search.trim()
                  ? `Search: "${search.trim()}"`
                  : "Review detected topics, keywords and emerging patterns."}
              </p>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-500">
              {category}
            </span>
          </div>

          <div className="p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-2xl text-violet-400">
              ⌕
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">
              No matching trend records
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Search and category filters are ready. Matching trend results
              will appear here when connected analytics data is available.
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