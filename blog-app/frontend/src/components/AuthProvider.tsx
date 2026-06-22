"use client";

import type { ReactNode } from "react";
import { AuthProvider as Provider } from "@/hooks/useAuth";

export function AuthProvider({ children }: { children: ReactNode }) {
  return <Provider>{children}</Provider>;
}
