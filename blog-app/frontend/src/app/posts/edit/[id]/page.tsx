"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PostForm, type PostFormValues } from "@/components/PostForm";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/lib/utils";
import { getMyPosts, getPostBySlugClient, updatePost } from "@/services/posts";
import type { Post } from "@/types";

export default function EditPostPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthLoading) {
      return;
    }

    if (!user) {
      router.push("/login");
      return;
    }

    const loadPost = async () => {
      try {
        const slug = searchParams.get("slug");

        if (slug) {
          const fetchedPost = await getPostBySlugClient(slug);
          setPost(fetchedPost);
          return;
        }

        const ownPosts = await getMyPosts();
        const foundPost = ownPosts.find((item) => item._id === params.id) || null;
        setPost(foundPost);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    loadPost();
  }, [isAuthLoading, params.id, router, searchParams, user]);

  const handleSubmit = async (values: PostFormValues) => {
    if (!post) {
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const { post: updatedPost } = await updatePost(post._id, values);
      router.push(`/posts/${updatedPost.slug}`);
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthLoading || isLoading) {
    return <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 text-slate-600">Loading editor...</main>;
  }

  if (!post) {
    return (
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-slate-700">Post not found or you do not have access.</div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Edit</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">{post.title}</h1>
        {error && <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        <div className="mt-6">
          <PostForm
            defaultValues={{ title: post.title, body: post.body }}
            isSubmitting={isSubmitting}
            submitLabel="Save changes"
            onSubmit={handleSubmit}
          />
        </div>
      </section>
    </main>
  );
}
