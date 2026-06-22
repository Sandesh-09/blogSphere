import Link from "next/link";
import { API_URL } from "@/lib/config";
import { excerpt, formatDate } from "@/lib/utils";
import type { Post } from "@/types";

async function getPosts() {
  const response = await fetch(`${API_URL}/api/posts`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Unable to load posts");
  }

  const data = (await response.json()) as { posts: Post[] };
  return data.posts;
}

export default async function HomePage() {
  let posts: Post[] = [];
  let error = "";

  try {
    posts = await getPosts();
  } catch (err) {
    error = err instanceof Error ? err.message : "Unable to load posts";
  }

  return (
    <main className="flex-1">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Newest first</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Read clear essays from the BlogSphere community.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        {error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>
        ) : posts.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
            No posts yet. Sign in and publish the first one.
          </div>
        ) : (
          <div className="grid gap-5">
            {posts.map((post) => (
              <article key={post._id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-2xl font-bold text-ink">{post.title}</h2>
                  <time className="text-sm text-slate-500">{formatDate(post.createdAt)}</time>
                </div>
                <p className="mt-2 text-sm font-medium text-slate-600">By {post.author.name}</p>
                <p className="mt-4 text-slate-700">{excerpt(post.body)}</p>
                <Link
                  href={`/posts/${post.slug}`}
                  className="mt-5 inline-flex rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  Read more
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
