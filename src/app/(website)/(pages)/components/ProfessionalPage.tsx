"use client";

import Link from "next/link";

type ProfessionalPageProps = {
  title: string;
  subtitle: string;
};

export default function ProfessionalPage({
  title,
  subtitle,
}: ProfessionalPageProps) {
  const links = [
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
          WORKSPACE
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                link.name.toLowerCase() === title.toLowerCase()
                  ? "bg-violet-600 font-semibold text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="font-semibold">Connect your account</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Connect a social media account to start viewing your analytics.
          </p>
          <Link
            href="/dashboard"
            className="mt-3 inline-block text-sm font-semibold text-violet-300 hover:text-white"
          >
            Go to dashboard →
          </Link>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-violet-600">
              WORKSPACE / ANALYTICS
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {subtitle}
            </p>
          </div>

          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            No account connected
          </span>
        </header>

        <section className="grid min-h-[420px] place-items-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-8 w-8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M7 15l3-3 3 2 4-5" />
              </svg>
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Connect an account to see your insights
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Your analytics, charts, performance metrics and reports will
              appear here after you connect a supported social media account.
              No sample data is displayed.
            </p>

            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
            >
              Go to Dashboard
              <span className="ml-2">→</span>
            </Link>

            <p className="mt-4 text-xs text-slate-400">
              Your connected account data will appear here when available.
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