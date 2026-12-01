"use client";

import Link from "next/link";
import { useState } from "react";

type Post = {
  id: number;
  title: string;
  date: string;
  time: string;
  platform: string;
  type: string;
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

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

export default function ContentCalendarPage() {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [platform, setPlatform] = useState("Facebook");
  const [type, setType] = useState("Post");
  const [message, setMessage] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarCells = [
    ...Array.from({ length: firstDay }, () => null as number | null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  while (calendarCells.length % 7 !== 0) {
    calendarCells.push(null);
  }

  const filteredPosts =
    filter === "All" ? posts : posts.filter((post) => post.type === filter);

  function changeMonth(amount: number) {
    setCurrentDate(new Date(year, month + amount, 1));
  }

  function addPost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !date) {
      setMessage("Please enter a post title and date.");
      return;
    }

    setPosts((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: title.trim(),
        date,
        time,
        platform,
        type,
      },
    ]);

    setTitle("");
    setDate("");
    setTime("09:00");
    setMessage("Post added to this calendar.");
    setShowForm(false);
  }

  function deletePost(id: number) {
    setPosts((previous) => previous.filter((post) => post.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-800 md:flex">
      <aside className="w-full shrink-0 bg-[#211b3b] p-5 text-white md:min-h-screen md:w-64">
        <Link href="/" className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500 text-xl font-bold">
            S
          </div>
          <div>
            <h2 className="font-bold tracking-wide">SocialIQ</h2>
            <p className="text-xs text-violet-300">Intelligence Platform</p>
          </div>
        </Link>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300/70">
          WORKSPACE
        </p>

        <nav className="grid grid-cols-2 gap-2 md:block md:space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                item.href === "/content-calendar"
                  ? "bg-violet-500 font-semibold text-white"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm font-semibold">Publishing Planner</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Organize your planned posts and keep your publishing schedule clear.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600">
              WORKSPACE / PUBLISHING
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Content Calendar
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Plan, organize and review your upcoming social media content.
            </p>
          </div>

          <button
            onClick={() => {
              setMessage("");
              setShowForm(!showForm);
            }}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            {showForm ? "Close Form" : "+ Add Post"}
          </button>
        </header>

        {message && (
          <div className="mb-5 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm text-violet-800">
            {message}
          </div>
        )}

        {showForm && (
          <section className="mb-6 rounded-2xl border border-violet-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Create Calendar Entry
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add a post to your local calendar.
            </p>

            <form onSubmit={addPost} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Post title
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter content title"
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-400"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-400"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Time
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-400"
                >
                  <option>Facebook</option>
                  <option>LinkedIn</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Content type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-400"
                >
                  <option>Post</option>
                  <option>Video</option>
                  <option>Story</option>
                  <option>Article</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  Save Calendar Entry
                </button>
              </div>
            </form>

            <p className="mt-4 text-xs text-slate-400">
              Entries are stored in page memory only and will reset if you refresh.
            </p>
          </section>
        )}

        <section className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Scheduled Entries</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {posts.length}
            </p>
            <p className="mt-1 text-xs text-slate-400">In this session</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Facebook Entries</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {posts.filter((post) => post.platform === "Facebook").length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Planned content</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">LinkedIn Entries</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {posts.filter((post) => post.platform === "LinkedIn").length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Planned content</p>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 sm:p-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{monthName}</h2>
              <p className="mt-1 text-sm text-slate-500">
                Monthly publishing overview
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400"
              >
                <option>All</option>
                <option>Post</option>
                <option>Video</option>
                <option>Story</option>
                <option>Article</option>
              </select>

              <button
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
              >
                ←
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"
              >
                Today
              </button>
              <button
                onClick={() => changeMonth(1)}
                aria-label="Next month"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
              >
                →
              </button>
            </div>
          </div>

          <div className="overflow-x-auto p-3 sm:p-5">
            <div className="min-w-[650px]">
              <div className="grid grid-cols-7 border-b border-slate-100">
                {weekdays.map((day) => (
                  <div
                    key={day}
                    className="px-2 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {calendarCells.map((day, index) => {
                  const cellDate =
                    day === null
                      ? ""
                      : `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

                  const dayPosts = filteredPosts.filter(
                    (post) => post.date === cellDate
                  );

                  const isToday =
                    day !== null &&
                    new Date().getFullYear() === year &&
                    new Date().getMonth() === month &&
                    new Date().getDate() === day;

                  return (
                    <div
                      key={`${year}-${month}-${index}`}
                      className="min-h-28 border-b border-r border-slate-100 p-2"
                    >
                      {day !== null && (
                        <>
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                              isToday
                                ? "bg-violet-600 font-bold text-white"
                                : "text-slate-600"
                            }`}
                          >
                            {day}
                          </span>

                          <div className="mt-2 space-y-1">
                            {dayPosts.map((post) => (
                              <div
                                key={post.id}
                                className="rounded-md border border-violet-100 bg-violet-50 p-1.5"
                              >
                                <p className="truncate text-[11px] font-semibold text-violet-800">
                                  {post.title}
                                </p>
                                <p className="mt-1 text-[10px] text-violet-600">
                                  {post.time} · {post.platform}
                                </p>
                                <button
                                  onClick={() => deletePost(post.id)}
                                  className="mt-1 text-[10px] text-rose-600 hover:underline"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4">
            <p className="text-xs text-slate-500">
              {filteredPosts.length} entries shown
            </p>
            <p className="text-xs text-slate-400">
              Calendar entries are not published automatically.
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