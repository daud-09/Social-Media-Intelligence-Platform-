import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white">
            S
          </div>
          <div>
            <p className="font-bold text-white">SocialSphere</p>
            <p className="text-xs text-slate-400">
              Social Media Intelligence Platform
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <Link href="/about" className="transition hover:text-white">
            About
          </Link>
          <Link href="/login" className="transition hover:text-white">
            Login
          </Link>
          <Link href="/register" className="transition hover:text-white">
            Register
          </Link>
        </nav>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} SocialSphere. All rights reserved.
        </p>
      </div>
    </footer>
  );
}