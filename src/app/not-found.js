import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center">
      <div className="max-w-md rounded-3xl border border-[#E5EAF0] bg-white p-8 shadow-xs">
        <span className="inline-flex rounded-full border border-[#D9E4F0] bg-[#EAF2F8] px-3 py-1 text-xs font-bold tracking-wider text-[#356AE6] uppercase">
          404
        </span>
        <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#243B53]">
          Page Not Found
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#243B53] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
