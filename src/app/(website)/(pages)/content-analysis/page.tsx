"use client";

import { useState } from "react";

const contentTypes = ["All Content", "Posts", "Images", "Videos", "Articles"];

export default function ContentAnalysisPage() {
  const [platform, setPlatform] = useState("LinkedIn");
  const [contentType, setContentType] = useState("All Content");
  const [search, setSearch] = useState("");

  const metrics = [
    {
      label: "Total Content",
      value: "—",
      description: "Analyzed content items",
      icon: "📝",
    },
    {
      label: "Total Impressions",
      value: "—",
      description: "Content visibility",
      icon: "👁️",
    },
    {
      label: "Average Engagement",
      value: "—",
      description: "Audience interactions",
      icon: "💬",
    },
    {
      label: "Top Content Type",
      value: "—",
      description: "Best performing format",
      icon: "🏆",
    },
  ];

  const analysisAreas = [
    {
      icon: "📝",
      title: "Content Quality",
      description:
        "Review content structure, clarity, relevance, and consistency.",
    },
    {
      icon: "📊",
      title: "Content Performance",
      description:
        "Evaluate impressions, reactions, comments, and shares.",
    },
    {
      icon: "🎯",
      title: "Audience Relevance",
      description:
        "Understand how well your content matches your target audience.",
    },
    {
      icon: "💡",
      title: "Content Opportunities",
      description:
        "Identify content gaps and discover ideas for future posts.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-900 sm:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              SOCIALINSIGHT / CONTENT INTELLIGENCE
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Content Analysis
            </h1>

            <p className="mt-2 text-slate-500">
              Understand your content, measure performance, and discover
              opportunities to improve your social media strategy.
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

        <section className="rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-7 text-white shadow-lg sm:p-10">
          <div className="max-w-3xl">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              CONTENT PERFORMANCE CENTER
            </span>

            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              Turn content into meaningful insights.
            </h2>

            <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
              Explore content formats, analyze audience engagement, and
              discover what works best on {platform}.
            </p>

            <a
              href="#content-library"
              className="mt-6 inline-block rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Explore Content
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

              <p className="mt-3 text-xs text-slate-500">
                {metric.description}
              </p>
            </article>
          ))}
        </section>

        <section
          id="content-library"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">Content Explorer</h2>
              <p className="mt-1 text-sm text-slate-500">
                Search and filter your content for analysis.
              </p>
            </div>

            <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {platform}
            </span>
          </div>

          <div className="mt-6">
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search content by title or keyword..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {contentTypes.map((type) => (
              <button
                key={type}
                onClick={() => setContentType(type)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  contentType === type
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="mt-6 flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              📂
            </div>

            <h3 className="mt-4 text-lg font-bold">
              No content data available
            </h3>

            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
              {search
                ? `No loaded content matches "${search}".`
                : `Your ${contentType.toLowerCase()} from ${platform} will appear here when content data is connected.`}
            </p>

            <p className="mt-3 text-xs text-slate-400">
              Content filters are ready. Real results require connected data.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Performance Overview</h2>

            <p className="mt-1 text-sm text-slate-500">
              Review content performance once analytics are available.
            </p>

            <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <span className="text-4xl">📈</span>

              <h3 className="mt-3 font-semibold">
                Waiting for analytics
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Performance charts will use actual impressions and engagement
                data when the integration is configured.
              </p>
            </div>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Analysis Categories</h2>

            <p className="mt-1 text-sm text-slate-500">
              Explore the main areas of content intelligence.
            </p>

            <div className="mt-6 space-y-5">
              {analysisAreas.map((area) => (
                <div key={area.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    {area.icon}
                  </div>

                  <div>
                    <h3 className="font-semibold">{area.title}</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          SocialInsight · Content Intelligence
        </footer>
      </div>
    </main>
  );
}