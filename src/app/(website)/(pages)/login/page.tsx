"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Login is not connected to an authentication service yet. Please configure authentication to sign in."
    );
  }

  return (
    <main className="flex min-h-screen bg-white text-slate-800">
      {/* Left branding panel */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#352078] via-[#6044c7] to-[#8871ed] p-12 text-white lg:flex xl:p-16">
        <div className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full border-[50px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/5 blur-2xl" />

        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-2xl font-extrabold">
            S
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight">
              SocialSphere
            </h1>
            <p className="text-xs text-violet-200">
              Intelligence Platform
            </p>
          </div>
        </Link>

        <div className="relative z-10 max-w-lg py-12">
          <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-violet-100">
            YOUR SOCIAL MEDIA WORKSPACE
          </span>

          <h2 className="mt-7 text-4xl font-extrabold leading-tight xl:text-5xl">
            Better insights.
            <br />
            Smarter content.
            <br />
            <span className="text-violet-200">Stronger strategy.</span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-violet-100 xl:text-base">
            Sign in to access your workspace for social media analytics,
            content planning, trend exploration, and reporting.
          </p>

          <div className="mt-9 space-y-4">
            {[
              "Organize your social media workflow",
              "Explore analytics when real data is available",
              "Plan content in one central workspace",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-sm">
                  ✓
                </span>
                <span className="text-sm text-violet-50">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-violet-200">
          SocialSphere · Social Media Intelligence
        </p>
      </section>

      {/* Login form */}
      <section className="flex w-full items-center justify-center px-5 py-10 sm:px-10 lg:w-1/2">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-700 lg:hidden"
          >
            <span>←</span> Back to Home
          </Link>

          <div className="mb-8 lg:mb-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl font-extrabold text-violet-700 lg:hidden">
              S
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
              Welcome Back
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Sign in to your account
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your details below to access your workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-slate-700"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setMessage(
                      "Password recovery is not configured yet. Please contact your platform administrator."
                    )
                  }
                  className="text-xs font-semibold text-violet-700 hover:text-violet-900"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setMessage("");
                  }}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-20 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 text-xs font-semibold text-slate-500 hover:text-violet-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 accent-violet-600"
              />
              <label
                htmlFor="remember"
                className="text-sm text-slate-600"
              >
                Remember me
              </label>
            </div>

            {message && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-800"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.99]"
            >
              Sign In <span>→</span>
            </button>
          </form>

          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-xs text-slate-400">
                NEW TO SOCIALSPHERE?
              </span>
            </div>
          </div>

          <p className="text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-violet-700 hover:text-violet-900"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-10 border-t border-slate-100 pt-5 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-slate-400 transition hover:text-violet-700"
            >
              ← Return to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}