import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { PageHead, Row } from "@/components/ui";
import { experience, work } from "@/data/experience";

export const metadata: Metadata = { title: "Experience", description: "Where I have worked and what I have built as a BCA student: frontend, full-stack web apps, mobile apps, desktop software and AI features." };

export default function ExperiencePage() {
  return (
    <>
      <PageHead
        title="Experience"
        text="Where I have worked, and what I have learned by building and publishing my own projects."
        action={<Link href="/projects" className="btn btn-ghost">See the projects <LuArrowRight aria-hidden /></Link>}
      />
      <div className="wrap py-6 lg:py-10">
        {work.map(({ company, place, about, role, dates, points }) => (
          <Row key={company} title={company} note={[role, dates, place].filter(Boolean).join(", ")}>
            <p className="text-lg">{about}</p>
            {points && (
              <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-lg leading-snug marker:text-secondary">
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </Row>
        ))}
        {experience.map(({ title, tools, points, seen }) => (
          <Row key={title} title={title} note={tools}>
            <ul className="max-w-2xl list-disc space-y-2 pl-5 text-lg leading-snug marker:text-secondary">
              {points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
              {seen.map(({ label, href }) => (
                <Link key={label} href={href} className="link">{label} <LuArrowRight aria-hidden /></Link>
              ))}
            </p>
          </Row>
        ))}
      </div>
    </>
  );
}
