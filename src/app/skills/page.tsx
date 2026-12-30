import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { PageHead, SkillCards } from "@/components/ui";

export const metadata: Metadata = { title: "Skills", description: "React.js, Next.js, TypeScript, PostgreSQL, Supabase, Flutter and JavaFX, with the projects where I use them." };

export default function Skills() {
  return (
    <>
      <PageHead
        title="Skills"
        text="The technologies I use to build websites and apps."
        action={<Link href="/projects" className="btn btn-ghost">See them in my projects <LuArrowRight aria-hidden /></Link>}
      />
      <div className="bg-wash">
        <div className="wrap py-12 lg:py-16">
          <h2 className="sr-only">Skills by area</h2>
          <SkillCards details />
        </div>
      </div>
    </>
  );
}
