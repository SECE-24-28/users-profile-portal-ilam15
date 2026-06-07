"use client";

import Link from "next/link";
import { useQuery, useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { GraduationCap, LogOut, Menu, X, User, LayoutDashboard } from "lucide-react";

export const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
    }
  }
`;

const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout
  }
`;

export default function Navbar() {
  const { data, loading, client } = useQuery<{ me?: { id: string; name: string; email: string } }>(ME_QUERY);
  const [logout] = useMutation(LOGOUT_MUTATION);
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      await client.clearStore();
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const user = data?.me;

  // Don't show complex navbar on login and register pages, just branding
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Branding */}
          <div className="flex items-center">
            <Link
              href={user ? "/dashboard" : "/"}
              className="flex items-center gap-2 font-sans text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20 dark:bg-indigo-500">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="hidden sm:inline bg-gradient-to-r from-zinc-900 to-zinc-600 bg-clip-text text-transparent dark:from-zinc-50 dark:to-zinc-300">
                EduProfile
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          {!isAuthPage && (
            <div className="hidden md:flex md:items-center md:gap-4">
              {loading ? (
                <div className="h-8 w-24 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
              ) : user ? (
                <>
                  <Link
                    href="/dashboard"
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      pathname === "/dashboard"
                        ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <Link
                    href="/profile"
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      pathname.startsWith("/profile")
                        ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                    }`}
                  >
                    <User className="h-4 w-4" />
                    My Profile
                  </Link>

                  <div className="h-4 w-[1px] bg-zinc-200 dark:bg-zinc-800" />

                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    Hello, <span className="font-semibold text-zinc-800 dark:text-zinc-200">{user.name}</span>
                  </span>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 hover:shadow dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-500/20 transition-all hover:bg-indigo-500 hover:shadow dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          )}

          {/* Mobile menu button */}
          {!isAuthPage && (
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && !isAuthPage && (
        <div className="border-b border-zinc-200 bg-white px-2 pt-2 pb-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950 md:hidden animate-in slide-in-from-top-2 duration-155">
          <div className="space-y-1">
            {loading ? (
              <div className="h-20 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
            ) : user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-base font-medium text-zinc-900 hover:bg-zinc-50 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  <LayoutDashboard className="h-5 w-5 text-zinc-500" />
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-base font-medium text-zinc-900 hover:bg-zinc-50 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  <User className="h-5 w-5 text-zinc-500" />
                  My Profile
                </Link>
                <div className="border-t border-zinc-100 my-2 dark:border-zinc-900" />
                <div className="px-3 py-2 text-sm text-zinc-500 dark:text-zinc-400">
                  Signed in as <span className="font-semibold text-zinc-800 dark:text-zinc-200">{user.email}</span>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-base font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 p-2">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-zinc-200 py-2.5 text-center text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-900"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-lg bg-indigo-600 py-2.5 text-center text-sm font-medium text-white hover:bg-indigo-500"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
