"use client";

import { useState } from "react";

const metrics = [
  { label: "Total Followers", value: "—", note: "Connect an account to view data", icon: "👥" },
  { label: "Profile Reach", value: "—", note: "No analytics data connected", icon: "🌐" },
  { label: "Profile Visits", value: "—", note: "No analytics data connected", icon: "👁️" },
  { label: "Growth Rate", value: "—", note: "No analytics data connected", icon: "📈" },
];

export default function AccountAnalysisPage() {
  const [platform, setPlatform] = useState("LinkedIn");

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              SOCIALINSIGHT / ANALYTICS
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Account Analysis
            </h1>
            <p className="mt-2 text-slate-500">
              Monitor account growth, reach and audience performance.
            </p>
          </div>

          <div className="flex gap-2">
            {["LinkedIn", "Facebook"].map((item) => (
              <button
                key={item}
                onClick={() => setPlatform(item)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  platform === item
                    ? "bg-blue-600 text-white shadow-md"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        <section className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-600 p-7 text-white shadow-lg sm:p-10">
          <p className="text-sm font-medium text-blue-100">
            YOUR ACCOUNT OVERVIEW
          </p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
            Understand your {platform} presence
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
            Connect your account to review real audience statistics, account
            activity and growth insights in one place.
          </p>
          <button className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
            Connect {platform} Account
          </button>
        </section>

        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {metric.label}
                </p>
                <span className="text-2xl">{metric.icon}</span>
              </div>
              <p className="mt-5 text-3xl font-bold">{metric.value}</p>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                {metric.note}
              </p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-bold">Account Growth</h2>
            <p className="mt-1 text-sm text-slate-500">
              Your account performance will appear here after connection.
            </p>
            <div className="mt-6 flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <span className="text-4xl">📊</span>
              <h3 className="mt-4 font-semibold">No data available yet</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Connect your {platform} account to display growth charts and
                historical account statistics.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Account Checklist</h2>
            <p className="mt-1 text-sm text-slate-500">
              Get started with your analytics.
            </p>
            <div className="mt-5 space-y-4">
              {[
                "Select a social platform",
                "Connect your account",
                "Load available analytics",
                "Review account performance",
              ].map((item, index) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          SocialInsight · Account Analytics
        </footer>
      </div>
    </main>
  );
}