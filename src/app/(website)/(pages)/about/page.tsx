import Link from "next/link";

const features = [
  {
    icon: "◉",
    title: "Account Analysis",
    description:
      "Understand account activity and audience performance using available social media data.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: "▤",
    title: "Content Intelligence",
    description:
      "Review content performance and organize your content planning workflow.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: "⌁",
    title: "Trend Detection",
    description:
      "Explore trends, hashtags, and topics when relevant data becomes available.",
    color: "bg-pink-100 text-pink-700",
  },
  {
    icon: "▦",
    title: "Content Planning",
    description:
      "Plan posts, manage your content calendar, and organize publishing ideas.",
    color: "bg-amber-100 text-amber-700",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-xl font-extrabold text-white shadow-lg shadow-violet-200">
              S
            </div>
            <div>
              <h1 className="font-extrabold tracking-tight text-slate-900">
                SocialSphere
              </h1>
              <p className="text-xs text-slate-500">
                Intelligence Platform
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-medium sm:gap-7">
            <Link href="/" className="text-slate-600 hover:text-violet-700">
              Home
            </Link>
            <Link href="/about" className="font-bold text-violet-700">
              About
            </Link>
            <Link
              href="/login"
              className="hidden text-slate-600 hover:text-violet-700 sm:inline"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-violet-600 px-4 py-2.5 text-white transition hover:bg-violet-700"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#382180] via-[#6044c7] to-[#8974ef] text-white">
        <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full border-[45px] border-white/10" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-violet-100">
              ABOUT OUR PLATFORM
            </span>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Turn social data
              <br />
              into smarter
              <br />
              <span className="text-violet-200">decisions.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-violet-100 sm:text-base">
              SocialSphere is a social media intelligence platform designed
              to bring analytics, content insights, trend exploration, and
              content planning tools together in one workspace.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
              >
                Explore Dashboard →
              </Link>
              <Link
                href="/content-calendar"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Content Calendar
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div>
                  <p className="text-sm font-bold">Intelligence Workspace</p>
                  <p className="mt-1 text-xs text-violet-200">
                    Your tools, connected in one place
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl">
                  ✦
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  ["Analytics", "↗"],
                  ["Content", "▤"],
                  ["Trends", "⌁"],
                  ["Planning", "▦"],
                ].map(([label, icon]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4"
                  >
                    <span className="text-2xl text-violet-200">{icon}</span>
                    <p className="mt-3 text-sm font-semibold">{label}</p>
                    <p className="mt-1 text-xs text-violet-200">
                      Workspace tool
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/15 bg-black/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                    ◉
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Data-driven insights</p>
                    <p className="mt-1 text-xs text-violet-200">
                      Display real data when available
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-violet-200">
              No sample analytics or fabricated performance figures.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
            What We Offer
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything in one workspace
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-500">
            Access dedicated tools to organize social media analysis and
            content workflows without switching between separate sections.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/50"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${feature.color}`}
              >
                {feature.icon}
              </div>
              <h3 className="mt-5 font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
              Our Approach
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Clear insights. Organized workflows.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-500">
              The platform separates analysis, discovery, planning, and
              reporting into focused sections. Analytics depend on actual
              social media data and supported integrations.
            </p>
          </div>

          <div className="space-y-4">
            {[
              ["01", "Analyze", "Review available account and content information."],
              ["02", "Discover", "Explore trends, topics, and hashtags."],
              ["03", "Plan", "Organize content and publishing schedules."],
              ["04", "Report", "Prepare reports from available information."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-sm font-extrabold text-violet-700">
                  {number}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-5 mb-12 rounded-3xl bg-slate-900 px-6 py-10 text-center text-white sm:mx-8 sm:px-10 sm:py-14 lg:mx-auto lg:max-w-7xl">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Ready to explore your workspace?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300">
          Visit the dashboard to access analytics, content planning, and reporting tools.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-violet-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-400"
        >
          Go to Dashboard →
        </Link>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} SocialSphere Intelligence Platform. All rights reserved.
      </footer>
    </main>
  );
}