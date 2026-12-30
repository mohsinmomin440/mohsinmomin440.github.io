import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { DownloadCv, PageHead, Row } from "@/components/ui";
import { apps, education, languages, me, websites } from "@/data/site";
import { experience, work } from "@/data/experience";
import { stack, tools } from "@/data/skills";

export const metadata: Metadata = { title: "CV", description: "CV of Mohsinali Momin, BCA student at CHARUSAT and full stack developer. Read it online or download the PDF." };

export default function Cv() {
  const selected = [websites[0], websites[1], apps[0], apps[2]];

  return (
    <>
      <PageHead
        title="CV"
        text="Read it here, or download the PDF."
        action={<DownloadCv className="btn-white" />}
      />
      <div className="wrap py-6 lg:py-10">
        <Row title="Summary">
          <p>
            BCA student and full stack developer who has published four websites in React.js and Next.js and built
            mobile apps in Flutter. Turns Figma designs into React.js and Tailwind CSS, and builds
            the login, user roles, databases and REST APIs behind them. {me.lookingFor}
          </p>
        </Row>
        <Row title="Education">
          <div>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <p>{education.years}</p>
          </div>
        </Row>
        <Row title="Skills">
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {[...stack, tools].map(({ title, items }) => (
              <div key={title}>
                <dt className="font-bold text-primary">{title}</dt>
                <dd>{items.map((i) => i.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Row>
        <Row title="Work experience">
          <div className="space-y-6">
            {work.map(({ company, place, about, role, dates, points }) => (
              <div key={company}>
                <h3>{[role, company].filter(Boolean).join(", ")}</h3>
                <p>{[dates, about, place].filter(Boolean).join(", ")}</p>
                {points && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-secondary">
                    {points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Row>
        <Row title="Project experience">
          <div className="space-y-6">
            {experience.map(({ title, points }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-secondary">
                  {points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Row>
        <Row title="Projects">
          <div className="space-y-6">
            {selected.map((p) => (
              <div key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="font-medium text-secondary">{p.stack.join(", ")}</p>
              </div>
            ))}
            <Link href="/projects" className="btn btn-line">More projects <LuArrowRight aria-hidden /></Link>
          </div>
        </Row>
        <Row title="Languages">
          <p>{languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</p>
        </Row>
      </div>
    </>
  );
}
