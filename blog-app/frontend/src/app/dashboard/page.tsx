"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { useAuth } from "@/hooks/useAuth";
import { formatDate, getErrorMessage } from "@/lib/utils";
import { deletePost, getMyPosts } from "@/services/posts";
import type { Post } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    if (isAuthLoading) {
      return;
    }

    if (!user) {
      router.push("/login");
      return;
    }

    const loadPosts = async () => {
      try {
        const ownPosts = await getMyPosts();
        setPosts(ownPosts);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    loadPosts();
  }, [isAuthLoading, router, user]);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Delete this post? This action cannot be undone.");

    if (!confirmed) {
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      await deletePost(id);
      setPosts((currentPosts) => currentPosts.filter((post) => post._id !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingId("");
    }
  };

  if (isAuthLoading || isLoading) {
    return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 text-slate-600">Loading dashboard...</main>;
  }

  if (!user) {
    return <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 text-slate-600">Redirecting...</main>;
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-ink">Your posts</h1>
        </div>
        <Link href="/posts/create" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800">
          <Plus className="h-4 w-4" aria-hidden="true" />
          New post
        </Link>
      </div>

      {error && <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="mt-6">
        {posts.length === 0 ? (
          <EmptyState title="No posts yet">
            <p>Create your first article and it will appear here.</p>
          </EmptyState>
        ) : (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
              <span className="col-span-7">Title</span>
              <span className="col-span-3">Created</span>
              <span className="col-span-2 text-right">Actions</span>
            </div>
            {posts.map((post) => (
              <div key={post._id} className="grid grid-cols-12 items-center gap-2 border-b border-slate-100 px-4 py-4 last:border-b-0">
                <div className="col-span-7 min-w-0">
                  <Link href={`/posts/${post.slug}`} className="font-semibold text-ink hover:text-brand">
                    {post.title}
                  </Link>
                  <p className="mt-1 truncate text-sm text-slate-500">{post.slug}</p>
                </div>
                <span className="col-span-3 text-sm text-slate-600">{formatDate(post.createdAt)}</span>
                <div className="col-span-2 flex justify-end gap-2">
                  <Link
                    href={`/posts/edit/${post._id}?slug=${post.slug}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
                    aria-label={`Edit ${post.title}`}
                    title="Edit"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-red-600 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    onClick={() => handleDelete(post._id)}
                    disabled={deletingId === post._id}
                    aria-label={`Delete ${post.title}`}
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
