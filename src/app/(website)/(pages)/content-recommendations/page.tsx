"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContentRecommendationsPage() {
  const [activeCategory, setActiveCategory] = useState("All Ideas");
  const [search, setSearch] = useState("");

  const categories = [
    "All Ideas",
    "Post Ideas",
    "Captions",
    "Content Formats",
    "Audience Growth",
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

  const sections = [
    {
      number: "01",
      title: "Content Ideas",
      description: "Discover relevant ideas for your next post.",
      icon: "✳",
    },
    {
      number: "02",
      title: "Caption Suggestions",
      description: "Explore caption recommendations for your content.",
      icon: "Aa",
    },
    {
      number: "03",
      title: "Format Recommendations",
      description: "Identify suitable formats for different content goals.",
      icon: "▤",
    },
    {
      number: "04",
      title: "Growth Opportunities",
      description: "Find opportunities to improve audience engagement.",
      icon: "↗",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f7fc] text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-[#20163d] p-5 text-white md:min-h-screen md:w-64">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-bold">
            S
          </div>
          <div>
            <h2 className="font-bold tracking-wide">SocialIQ</h2>
            <p className="text-xs text-violet-300">Intelligence Platform</p>
          </div>
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
          WORKSPACE
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                item.href === "/content-recommendations"
                  ? "bg-white font-semibold text-violet-800 shadow-sm"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-lg text-violet-200">
            ✧
          </div>
          <p className="mt-3 text-sm font-semibold">Smart Suggestions</p>
          <p className="mt-2 text-xs leading-5 text-violet-200/70">
            Organize content ideas and recommendations in one workspace.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">
              CONTENT STUDIO / IDEAS
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Content Recommendations
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Find content opportunities, explore creative directions and
              organize recommendations for your social media strategy.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700"
          >
            Export / Print
          </button>
        </header>

        <section className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            <div className="p-6 sm:p-8">
              <span className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                CONTENT PLANNING
              </span>
              <h2 className="mt-5 max-w-lg text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                Turn content insights into your next great idea.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">
                Review recommendations by type and find ideas that match
                your content goals. Your personalized results will appear
                when recommendation data becomes available.
              </p>

              <div className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search recommendations..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white"
                />
                <button
                  onClick={() => setActiveCategory("All Ideas")}
                  className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-800"
                >
                  View Ideas
                </button>
              </div>
            </div>

            <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-[#ede9fe] via-[#f5eaff] to-[#fce7f3] p-8">
              <div className="absolute h-48 w-48 rounded-full border border-violet-300/60" />
              <div className="absolute h-36 w-36 rounded-full border border-fuchsia-300/70" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-4xl text-violet-700 shadow-xl shadow-violet-900/10">
                ✧
              </div>
              <span className="absolute left-[18%] top-[22%] rounded-xl bg-white px-3 py-2 text-xs font-semibold text-violet-700 shadow-sm">
                Ideas
              </span>
              <span className="absolute bottom-[20%] right-[12%] rounded-xl bg-white px-3 py-2 text-xs font-semibold text-fuchsia-700 shadow-sm">
                Strategy
              </span>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Recommendation Library
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Browse ideas by content type or objective.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-violet-700 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sections.map((item, index) => (
            <div
              key={item.number}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-lg font-semibold text-violet-700">
                  {item.icon}
                </span>
                <span className="text-xs font-semibold tracking-wider text-slate-300">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-5 font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                {item.description}
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <span className="text-xs font-medium text-slate-400">
                  {index + 1 === 0 ? "" : "Awaiting available data"}
                </span>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-7 grid gap-6 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Recommended Content Ideas
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {search.trim()
                    ? `Searching for: "${search.trim()}"`
                    : "Your personalized content suggestions will be listed here."}
                </p>
              </div>
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500">
                {activeCategory}
              </span>
            </div>

            <div className="mt-5 flex min-h-60 flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-violet-50/40 p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-violet-400 shadow-sm">
                ✧
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                No recommendations available
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                No sample ideas are being displayed. Actual recommendations
                will appear here when the platform has the required data.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-slate-900">Planning Notes</h2>
            <p className="mt-1 text-sm text-slate-500">
              Keep your content priorities organized.
            </p>

            <textarea
              placeholder="Write your content goals or planning notes..."
              rows={6}
              className="mt-5 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white"
            />

            <p className="mt-3 text-xs leading-5 text-slate-400">
              Notes are not saved to the database in this version.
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