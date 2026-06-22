import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { API_URL } from "@/lib/config";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types";

async function getPost(slug: string) {
  const response = await fetch(`${API_URL}/api/posts/${slug}`, {
    cache: "no-store"
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as { post: Post };
  return data.post;
}

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return (
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-ink">Post not found</h1>
          <Link href="/" className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline">
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Link href="/" className="text-sm font-semibold text-brand hover:underline">
          Back to posts
        </Link>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink">{post.title}</h1>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
          <span>By {post.author.name}</span>
          <span>Created {formatDate(post.createdAt)}</span>
          <span>Updated {formatDate(post.updatedAt)}</span>
        </div>
        <div className="prose-blog mt-8 max-w-none">
          <ReactMarkdown>{post.body}</ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
