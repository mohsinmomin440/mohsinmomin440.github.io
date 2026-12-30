import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { Logo, PageHead, Row } from "@/components/ui";
import { stack, tools } from "@/data/skills";

export const metadata: Metadata = { title: "Skills", description: "React.js, Next.js, TypeScript, PostgreSQL, Supabase, Flutter, JavaFX and C#, with the projects where I use them." };

export default function Skills() {
  return (
    <>
      <PageHead
        title="Skills"
        text="The technologies I use to build websites and apps."
        action={<Link href="/projects" className="btn btn-ghost">See them in my projects <LuArrowRight aria-hidden /></Link>}
      />
      <div className="wrap py-6 lg:py-10">
        {[...stack, tools].map(({ title, items }) => (
          <Row key={title} title={title}>
            <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {items.map(({ name, logo, text }) => (
                <li key={name} className="flex items-start gap-4">
                  <Logo file={logo} size={36} />
                  <div>
                    <h3 className="text-lg leading-tight">{name}</h3>
                    <p className="mt-0.5 leading-snug">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </div>
    </>
  );
}
