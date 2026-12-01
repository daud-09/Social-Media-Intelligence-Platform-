"use client";

import { useState } from "react";

const metrics = [
  {
    label: "Competitors Tracked",
    value: "—",
    note: "Add competitors to begin",
    icon: "🎯",
  },
  {
    label: "Average Engagement",
    value: "—",
    note: "Waiting for analytics data",
    icon: "💬",
  },
  {
    label: "Top Performing Post",
    value: "—",
    note: "No posts analyzed yet",
    icon: "🏆",
  },
  {
    label: "Posting Frequency",
    value: "—",
    note: "No competitor data available",
    icon: "📅",
  },
];

export default function CompetitorAnalysisPage() {
  const [platform, setPlatform] = useState("LinkedIn");
  const [competitorName, setCompetitorName] = useState("");
  const [competitors, setCompetitors] = useState<string[]>([]);

  function addCompetitor() {
    const name = competitorName.trim();

    if (!name) return;

    if (
      competitors.some(
        (competitor) => competitor.toLowerCase() === name.toLowerCase()
      )
    ) {
      return;
    }

    setCompetitors((previous) => [...previous, name]);
    setCompetitorName("");
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              SOCIALINSIGHT / COMPETITIVE INTELLIGENCE
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Competitor Analysis
            </h1>

            <p className="mt-2 text-slate-500">
              Analyze competitors, compare strategies, and discover
              opportunities to improve your social media performance.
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

        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-700 p-7 text-white shadow-lg sm:p-10">
          <div className="max-w-3xl">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              COMPETITIVE INSIGHTS
            </span>

            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              Know your competition. Find your advantage.
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
              Track competing brands, review their content strategies,
              and identify opportunities across {platform}.
            </p>

            <a
              href="#add-competitor"
              className="mt-6 inline-block rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
            >
              + Add Competitor
            </a>
          </div>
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

        <section
          id="add-competitor"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <h2 className="text-xl font-bold">Manage Competitors</h2>
            <p className="mt-2 text-sm text-slate-500">
              Add competitor names to create your tracking list.
            </p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              addCompetitor();
            }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={competitorName}
              onChange={(event) => setCompetitorName(event.target.value)}
              placeholder="Enter competitor or brand name"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Add Competitor
            </button>
          </form>

          <div className="mt-6">
            {competitors.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
                <span className="text-3xl">🏢</span>
                <p className="mt-3 font-semibold text-slate-700">
                  No competitors added
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Your competitor list will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {competitors.map((competitor) => (
                  <div
                    key={competitor}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-700">
                        {competitor.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold">{competitor}</p>
                        <p className="text-xs text-slate-500">
                          {platform} · Awaiting analytics
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        setCompetitors((previous) =>
                          previous.filter((name) => name !== competitor)
                        )
                      }
                      className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Performance Comparison</h2>
            <p className="mt-1 text-sm text-slate-500">
              Compare your performance with competing accounts.
            </p>

            <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <span className="text-4xl">📊</span>
              <h3 className="mt-3 font-semibold">Comparison unavailable</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Connect supported social accounts and load real analytics
                to compare engagement and audience performance.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">What You Can Analyze</h2>
            <p className="mt-1 text-sm text-slate-500">
              Key areas for competitive research.
            </p>

            <div className="mt-6 space-y-4">
              {[
                {
                  icon: "📝",
                  title: "Content Strategy",
                  description: "Review content formats and publishing themes.",
                },
                {
                  icon: "❤️",
                  title: "Audience Engagement",
                  description: "Compare likes, comments, and interactions.",
                },
                {
                  icon: "⏰",
                  title: "Posting Schedule",
                  description: "Identify publishing patterns and frequency.",
                },
                {
                  icon: "💡",
                  title: "Growth Opportunities",
                  description: "Discover content gaps and new ideas.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          SocialInsight · Competitor Intelligence
        </footer>
      </div>
    </main>
  );
}