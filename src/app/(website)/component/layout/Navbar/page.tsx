"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Account Analysis", href: "/account-analysis" },
  { name: "Content Analysis", href: "/content-analysis" },
  { name: "Competitor Analysis", href: "/competitor-analysis" },
  { name: "Hashtag Analysis", href: "/hashtag-analysis" },
  { name: "Topic Analysis", href: "/topic-analysis" },
  { name: "Engagement Analysis", href: "/engagement-analysis" },
  { name: "Content Performance", href: "/content-performance" },
  { name: "Trend Dectection", href: "/trend-dectection" },
  { name: "Content Recommendations", href: "/content-recommendations" },
  { name: "Posting Strategy", href: "/posting-strategy" },
  { name: "Content Calender", href: "/content-calender" },
  { name: "Reports", href: "/reports" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-sm">
            S
          </span>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Social<span className="text-blue-600">Insight</span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/login"
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </div>

      <nav className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}