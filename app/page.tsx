"use client";

import Link from "next/link";
import { useQuery } from "@apollo/client/react";
import { ME_QUERY } from "../components/Navbar";
import { GraduationCap, ArrowRight, ShieldCheck, Database, Zap, Sparkles } from "lucide-react";

export default function Home() {
  const { data, loading } = useQuery<{ me?: { id: string; name: string; email: string } }>(ME_QUERY);
  const user = data?.me;

  return (
    <div className="relative flex-grow flex flex-col items-center justify-center overflow-hidden py-20 px-4">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.15),transparent_50%)]" />

      <main className="mx-auto max-w-5xl text-center flex flex-col items-center">
        {/* Banner Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/50 bg-indigo-50/50 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-950/30 dark:text-indigo-400 mb-8 animate-fade-in">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          <span>Modern Next.js 16 + GraphQL Application</span>
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-6xl lg:text-7xl leading-tight">
          Manage Student Profiles with{" "}
          <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-purple-400">
            Absolute Security.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
          A high-performance student database system featuring JWT authorization, secure password hashing,
          seamless Cloudinary image upload, and dynamic Apollo GraphQL state management.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          {loading ? (
            <div className="h-12 w-48 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
          ) : user ? (
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/35 hover:-translate-y-0.5"
            >
              Go to Dashboard
              <ArrowRight className="h-5 w-5" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/35 hover:-translate-y-0.5"
              >
                Sign In
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-8 text-base font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 hover:-translate-y-0.5"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-3 text-left w-full">
          <div className="rounded-2xl border border-zinc-200/60 bg-white/50 p-6 shadow-sm backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-900/50">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">JWT Cookie Security</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              HTTP-only credentials matching with client-side state mapping protects your workspace session keys from XSS.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/60 bg-white/50 p-6 shadow-sm backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-900/50">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">Prisma + PostgreSQL</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Fully typed database models with auto-generated migrations provide SQL-injection safe data operations.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/60 bg-white/50 p-6 shadow-sm backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-900/50">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">Next.js 16 + Apollo</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Experience speed with sub-second API round-trips using route-handler integrated Apollo Server and GraphQL mutations.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
