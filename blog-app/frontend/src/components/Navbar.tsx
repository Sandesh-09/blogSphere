"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, PenLine, UserCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/Button";

export function Navbar() {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-ink">
          BlogSphere
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            Home
          </Link>
          {!isLoading && user ? (
            <>
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
                <UserCircle className="h-4 w-4" aria-hidden="true" />
                Dashboard
              </Link>
              <Link href="/posts/create" className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
                <PenLine className="h-4 w-4" aria-hidden="true" />
                Write
              </Link>
              <Button variant="secondary" onClick={handleLogout} aria-label="Log out">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
                Login
              </Link>
              <Link href="/register" className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
