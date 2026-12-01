"use client";

import Link from "next/link";
import { useState } from "react";

export default function PostingStrategyPage() {
  const [goal, setGoal] = useState("Audience Growth");
  const [platform, setPlatform] = useState("All Platforms");
  const [notes, setNotes] = useState("");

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

  const strategyAreas = [
    {
      number: "01",
      title: "Posting Frequency",
      description: "Plan how often content should be published.",
      icon: "◷",
    },
    {
      number: "02",
      title: "Best Posting Times",
      description: "Identify suitable publishing times from audience activity.",
      icon: "◷",
    },
    {
      number: "03",
      title: "Content Mix",
      description: "Balance posts, videos, stories and other formats.",
      icon: "▤",
    },
    {
      number: "04",
      title: "Performance Goals",
      description: "Align publishing decisions with measurable objectives.",
      icon: "↗",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-[#142a32] p-5 text-white md:min-h-screen md:w-64">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400 text-xl font-bold text-[#142a32]">
            S
          </div>
          <div>
            <h2 className="font-bold tracking-wide">SocialIQ</h2>
            <p className="text-xs text-teal-200/70">Intelligence Platform</p>
          </div>
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-300/70">
          NAVIGATION
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                item.href === "/posting-strategy"
                  ? "bg-teal-400 font-semibold text-[#142a32]"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-300/15 text-lg text-teal-200">
            ◈
          </div>
          <p className="mt-3 text-sm font-semibold">Strategy Workspace</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Organize your publishing goals and content planning in one place.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
              PLANNING / STRATEGY
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Posting Strategy
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Build a structured publishing plan, define content goals and
              prepare a consistent social media strategy.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-800"
          >
            Export / Print
          </button>
        </header>

        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#173b43] via-[#20545a] to-[#327b75] p-6 text-white sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-100">
                STRATEGY BUILDER
              </span>
              <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight">
                Plan with purpose. Publish with consistency.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-6 text-teal-50/80">
                Define your objectives and organize your publishing approach.
                Recommendations based on analytics can be added when real
                platform data is available.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm font-semibold text-teal-50">
                Strategy Preferences
              </p>

              <label className="mt-4 block text-xs font-medium text-teal-100">
                Primary objective
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-[#20545a] px-3 py-3 text-sm text-white outline-none focus:border-teal-200"
              >
                <option>Audience Growth</option>
                <option>Engagement</option>
                <option>Brand Awareness</option>
                <option>Website Traffic</option>
                <option>Lead Generation</option>
              </select>

              <label className="mt-4 block text-xs font-medium text-teal-100">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/20 bg-[#20545a] px-3 py-3 text-sm text-white outline-none focus:border-teal-200"
              >
                <option>All Platforms</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
              </select>

              <p className="mt-4 text-xs leading-5 text-teal-100/70">
                Selected: {goal} · {platform}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-7">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-900">
              Strategy Framework
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Key areas for planning an effective publishing strategy.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {strategyAreas.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl text-teal-700">
                    {item.icon}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-5 font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                  {item.description}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400">
                  Awaiting analytics data
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 grid gap-6 xl:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">
                  Weekly Posting Plan
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your publishing schedule at a glance.
                </p>
              </div>
              <Link
                href="/content-calendar"
                className="rounded-lg bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-100"
              >
                Open Calendar →
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
                (day) => (
                  <div
                    key={day}
                    className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3"
                  >
                    <p className="text-xs font-semibold text-slate-600">
                      {day}
                    </p>
                    <div className="mt-4 flex h-10 items-center justify-center rounded-lg bg-white text-lg text-slate-300">
                      +
                    </div>
                    <p className="mt-2 text-center text-[11px] text-slate-400">
                      No plan set
                    </p>
                  </div>
                )
              )}
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-400">
              This is an empty planning layout. No posting schedule has been
              generated or saved.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
            <h2 className="font-bold text-slate-900">Strategy Notes</h2>
            <p className="mt-1 text-sm text-slate-500">
              Record objectives and planning ideas.
            </p>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write your goals, preferred posting frequency, content priorities..."
              rows={7}
              className="mt-5 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white"
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                {notes.length} characters
              </span>
              <button
                onClick={() => setNotes("")}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Clear Notes
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Notes remain in this page session; saving to a database is not
              configured yet.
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