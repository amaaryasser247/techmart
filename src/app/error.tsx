"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[calc(100vh-200px)] max-w-4xl items-center justify-center px-5 py-16 sm:py-24"
    >
      <div className="animate-fade-up relative w-full overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white px-6 py-16 text-center shadow-[0_20px_50px_-30px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420] sm:px-12 sm:py-20">
        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-8 ring-rose-50/60 dark:bg-rose-950/50 dark:text-rose-400 dark:ring-rose-950/25">
            <AlertTriangle className="size-8" strokeWidth={1.6} />
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-rose-600 dark:text-rose-400">
            Something went wrong
          </p>

          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
            We hit an unexpected snag<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
            Don&apos;t worry—you can try loading this page again or head back to
            the TechMart homepage.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1d2c26] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
            >
              <RotateCcw className="size-4 text-[#d0ed98] dark:text-[#14201b]" />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[#d9dfd3] bg-[#fafaf8] px-6 text-sm font-semibold text-[#192321] transition-colors hover:border-[#b9c6ad] hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#22302a] dark:text-[#eef2ea] dark:hover:bg-[#2a3a32]"
            >
              <ArrowLeft className="size-4" />
              Go home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
