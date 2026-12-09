"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);
  const pageRef = useRef(1);

  const LIMIT = 10;

  const fetchPosts = useCallback(async (
    pageNumber: number,
    append = false
  ) => {
    if (loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageNumber}&_limit=${LIMIT}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch posts");
      }

      const data: Post[] = await response.json();

      setPosts((previous) =>
        append ? [...previous, ...data] : data
      );

      setHasMore(data.length === LIMIT);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  // Pagination
  const changePage = (newPage: number) => {
    if (newPage < 1 || newPage > 4 || loadingRef.current) return;

    pageRef.current = newPage;
    setPage(newPage);
    setHasMore(true);
    fetchPosts(newPage, false);
  };

  // Infinite Scroll
  useEffect(() => {
    const target = observerRef.current;

    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !loadingRef.current &&
          pageRef.current < 4 &&
          hasMore
        ) {
          const nextPage = pageRef.current + 1;

          pageRef.current = nextPage;
          setPage(nextPage);
          fetchPosts(nextPage, true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [fetchPosts, hasMore]);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-4xl">

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            Social Media Intelligence Platform
          </h1>
          <p className="mt-2 text-gray-600">
            RESTful API, Pagination and Infinite Scroll
          </p>
        </header>

        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">

          <button
            onClick={() => changePage(page - 1)}
            disabled={page === 1 || loading}
            className="rounded-lg bg-gray-800 px-4 py-2 text-white disabled:opacity-40"
          >
            Previous
          </button>

          {[1, 2, 3, 4].map((number) => (
            <button
              key={number}
              onClick={() => changePage(number)}
              disabled={loading}
              className={`rounded-lg px-4 py-2 font-semibold ${
                page === number
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-800 border"
              }`}
            >
              {number}
            </button>
          ))}

          <button
            onClick={() => changePage(page + 1)}
            disabled={page === 4 || loading}
            className="rounded-lg bg-gray-800 px-4 py-2 text-white disabled:opacity-40"
          >
            Next
          </button>

        </div>

        <div className="mb-5 text-center text-sm text-gray-600">
          Current Page: <strong>{page}</strong>
        </div>

        <section className="space-y-4">

          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-600">
                  Post #{post.id}
                </span>
                <span className="text-xs text-gray-500">
                  User {post.userId}
                </span>
              </div>

              <h2 className="mb-2 text-lg font-bold capitalize">
                {post.title}
              </h2>

              <p className="leading-7 text-gray-600">
                {post.body}
              </p>
            </article>
          ))}

        </section>

        {loading && (
          <p className="py-6 text-center text-blue-600">
            Loading posts...
          </p>
        )}

        <div ref={observerRef} className="h-10" />

        {!hasMore && (
          <p className="py-5 text-center text-gray-500">
            All posts have been loaded.
          </p>
        )}

        <p className="pb-8 text-center text-sm text-gray-500">
          Scroll down to automatically load more posts.
        </p>

      </div>
    </main>
  );
}