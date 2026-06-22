"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PostForm, type PostFormValues } from "@/components/PostForm";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/lib/utils";
import { createPost } from "@/services/posts";

export default function CreatePostPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [isLoading, router, user]);

  const handleSubmit = async (values: PostFormValues) => {
    setIsSubmitting(true);
    setError("");

    try {
      const { post } = await createPost(values);
      router.push(`/posts/${post.slug}`);
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 text-slate-600">Checking your session...</main>;
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Create</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">New post</h1>
        {error && <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
        <div className="mt-6">
          <PostForm isSubmitting={isSubmitting} submitLabel="Publish post" onSubmit={handleSubmit} />
        </div>
      </section>
    </main>
  );
}
