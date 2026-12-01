"use client";

import Link from "next/link";
import { useState } from "react";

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

const reportTypes = [
  {
    title: "Account Overview",
    description: "Account activity, audience growth and overall performance.",
    icon: "◎",
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    title: "Content Performance",
    description: "Review content reach, impressions and post engagement.",
    icon: "▤",
    color: "bg-violet-50 text-violet-700",
  },
  {
    title: "Engagement Report",
    description: "Analyze interactions and audience response.",
    icon: "↗",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Trend Report",
    description: "Summarize detected topics and emerging trends.",
    icon: "⌁",
    color: "bg-amber-50 text-amber-700",
  },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState("Last 30 days");
  const [platform, setPlatform] = useState("All Platforms");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");

  function handleExport() {
    setMessage(
      "No report data is available to export yet. Reports can be generated when real analytics data is connected."
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6fa] text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-[#191b35] p-5 text-white md:min-h-screen md:w-64">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-xl font-bold">
            S
          </div>
          <div>
            <h2 className="font-bold tracking-wide">SocialIQ</h2>
            <p className="text-xs text-indigo-200">Intelligence Platform</p>
          </div>
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300/70">
          WORKSPACE
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                item.href === "/reports"
                  ? "bg-indigo-500 font-semibold text-white shadow-md shadow-indigo-950/30"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-400/15 text-lg text-indigo-200">
            ▧
          </div>
          <p className="mt-3 text-sm font-semibold">Reports Center</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Review your analytics and organize performance reporting.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-7 lg:p-10">
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              WORKSPACE / REPORTING
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Reports Center
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Review social media performance, organize analytics reports and
              prepare data-driven summaries in one workspace.
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
          >
            Print Page
          </button>
        </header>

        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#252957] via-[#3d4387] to-[#6268b9] p-6 text-white sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                ANALYTICS REPORTING
              </span>
              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                Your data. Your insights.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100">
                Choose a reporting period and platform to prepare your
                analytics view. Actual report values will appear when data
                becomes available.
              </p>
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-5xl">
              ▧
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h2 className="font-bold text-slate-900">Report Filters</h2>
            <p className="mt-1 text-sm text-slate-500">
              Select the period and platform for your reporting view.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Reporting Period
              </label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-400"
              >
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Custom Range</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-400"
              >
                <option>All Platforms</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
              </select>
            </div>

            {period === "Custom Range" && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate || undefined}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-indigo-400"
                  />
                </div>
              </>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <p className="text-xs text-slate-500">
              Selected: {period} · {platform}
              {period === "Custom Range" && startDate && endDate
                ? ` · ${startDate} to ${endDate}`
                : ""}
            </p>
            <button
              onClick={handleExport}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Export Report
            </button>
          </div>

          {message && (
            <p className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm leading-5 text-amber-800">
              {message}
            </p>
          )}
        </section>

        <section className="mt-7">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-900">
              Report Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose the area you want to review.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {reportTypes.map((report) => (
              <div
                key={report.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${report.color}`}
                >
                  {report.icon}
                </div>
                <h3 className="mt-5 font-bold text-slate-900">
                  {report.title}
                </h3>
                <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                  {report.description}
                </p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-400">
                    Awaiting available data
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 grid gap-6 xl:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3">
            <div>
              <h2 className="font-bold text-slate-900">
                Performance Summary
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Summary of key analytics for the selected filters.
              </p>
            </div>

            <div className="mt-5 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-indigo-400 shadow-sm">
                ▥
              </div>
              <h3 className="mt-4 font-semibold text-slate-800">
                No report data available
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Your performance summaries and charts will appear here when
                analytics records are available.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
            <h2 className="font-bold text-slate-900">Report Activity</h2>
            <p className="mt-1 text-sm text-slate-500">
              Recently generated reports.
            </p>

            <div className="mt-5 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-slate-400 shadow-sm">
                ◷
              </div>
              <h3 className="mt-4 font-semibold text-slate-700">
                No report history
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Generated report records will be listed here when available.
              </p>
            </div>
          </div>
        </section>

        <footer className="py-7 text-center text-xs text-slate-400">
          © 2026 SocialIQ Intelligence Platform
        </footer>
      </main>
    </div>
  );
}