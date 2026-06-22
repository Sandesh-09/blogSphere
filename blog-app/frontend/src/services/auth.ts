import api from "@/services/api";
import type { User } from "@/types";

export type AuthPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = AuthPayload & {
  name: string;
};

export const registerUser = async (payload: RegisterPayload) => {
  const { data } = await api.post<{ user: User; message: string }>("/auth/register", payload);
  return data;
};

export const loginUser = async (payload: AuthPayload) => {
  const { data } = await api.post<{ user: User; message: string }>("/auth/login", payload);
  return data;
};

export const logoutUser = async () => {
  const { data } = await api.post<{ message: string }>("/auth/logout");
  return data;
};

export const getMe = async () => {
  const { data } = await api.get<{ user: User }>("/auth/me");
  return data.user;
};
