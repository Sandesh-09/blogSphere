"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/Button";

const postSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200, "Title must be 200 characters or fewer"),
  body: z.string().trim().min(1, "Body is required").max(10000, "Body must be 10,000 characters or fewer")
});

export type PostFormValues = z.infer<typeof postSchema>;

export function PostForm({
  defaultValues,
  isSubmitting,
  submitLabel,
  onSubmit
}: {
  defaultValues?: PostFormValues;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (values: PostFormValues) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: defaultValues || { title: "", body: "" }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="title" className="text-sm font-semibold text-ink">
          Title
        </label>
        <input
          id="title"
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-teal-100"
          placeholder="A practical guide to..."
          {...register("title")}
        />
        {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="body" className="text-sm font-semibold text-ink">
          Markdown body
        </label>
        <textarea
          id="body"
          rows={16}
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-teal-100"
          placeholder={"## Start writing\n\nUse markdown for headings, lists, links, and code."}
          {...register("body")}
        />
        {errors.body && <p className="mt-2 text-sm text-red-600">{errors.body.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        <Save className="h-4 w-4" aria-hidden="true" />
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
