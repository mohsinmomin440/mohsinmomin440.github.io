import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" text="This address does not exist. The page may have moved, or the link may have a typing mistake." />
      <div className="wrap flex flex-wrap gap-3 py-14 lg:py-20">
        <Link href="/" className="btn btn-main">Go to the home page <LuArrowRight aria-hidden /></Link>
        <Link href="/projects" className="btn btn-line">See my projects</Link>
      </div>
    </>
  );
}
