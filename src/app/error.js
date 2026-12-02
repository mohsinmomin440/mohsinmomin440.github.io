"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error("Portfolio rendering error:", error);
  }, [error]);

  const details =
    typeof error?.message === "string" && error.message.trim()
      ? error.message
      : "No additional error details were provided.";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-5 py-12">
      <section
        role="alert"
        className="w-full max-w-xl rounded-3xl border border-[#E5EAF0] bg-white p-7 shadow-sm sm:p-9"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-600">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <p className="mt-5 text-xs font-bold tracking-[0.16em] text-red-700 uppercase">
          Something went wrong
        </p>
        <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#243B53] sm:text-3xl">
          This view couldn&apos;t be loaded.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
          Try loading this view again. If the problem continues, return to the
          portfolio home page.
        </p>

        <details className="mt-5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4">
          <summary className="cursor-pointer text-xs font-semibold text-[#243B53]">
            Show technical error details
          </summary>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-[#64748B]">
            {details}
          </pre>
        </details>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#243B53] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D9E4F0] bg-[#EAF2F8] px-4 py-2.5 text-sm font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
}
