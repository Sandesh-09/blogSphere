import api from "@/services/api";
import type { Post } from "@/types";

export type PostPayload = {
  title: string;
  body: string;
};

export const getMyPosts = async () => {
  const { data } = await api.get<{ posts: Post[] }>("/posts?mine=true");
  return data.posts;
};

export const createPost = async (payload: PostPayload) => {
  const { data } = await api.post<{ post: Post; message: string }>("/posts", payload);
  return data;
};

export const updatePost = async (id: string, payload: PostPayload) => {
  const { data } = await api.put<{ post: Post; message: string }>(`/posts/${id}`, payload);
  return data;
};

export const deletePost = async (id: string) => {
  const { data } = await api.delete<{ message: string }>(`/posts/${id}`);
  return data;
};

export const getPostBySlugClient = async (slug: string) => {
  const { data } = await api.get<{ post: Post }>(`/posts/${slug}`);
  return data.post;
};
