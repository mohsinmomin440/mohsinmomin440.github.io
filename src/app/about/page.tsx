import type { Metadata } from "next";
import { DownloadCv, PageHead, Row } from "@/components/ui";
import { education, languages, me } from "@/data/site";

export const metadata: Metadata = { title: "About", description: "BCA student at CHARUSAT from Gujarat who builds websites and mobile apps: education, languages and what I work on." };

const work = [
  { title: "Web development", text: "React.js, Next.js, TypeScript" },
  { title: "Login and data", text: "Supabase, PostgreSQL, REST APIs" },
  { title: "Mobile apps", text: "Flutter, Dart, React Native" },
  { title: "Desktop software", text: "Java, JavaFX" },
  { title: "Design to code", text: "Figma, Tailwind CSS, Bootstrap" },
  { title: "AI features", text: "Notes, flashcards and study plans with Google Gemini" },
];

export default function About() {
  return (
    <>
      <PageHead
        title="About me"
        text={`I'm ${me.name}, a BCA student from Gujarat who builds websites and mobile apps.`}
        action={<DownloadCv className="btn-white" />}
      />
      <div className="wrap py-6 lg:py-10">
        <Row title="What I do">
          <div className="max-w-2xl space-y-4 text-lg">
            <p>
              I take a layout from Figma, split it into reusable React.js components and style it with
              Tailwind CSS, so it works on a phone as well as a large monitor.
            </p>
            <p>
              I also work beyond the screen: login, user roles and databases for web apps, and AI
              features that summarise notes and answer questions.
            </p>
            <p className="font-semibold text-primary">{me.now}</p>
          </div>
        </Row>
        <Row title="Education">
          <h3 className="text-xl">{education.degree}</h3>
          <p className="mt-1">{education.school}</p>
          <p>{education.years}</p>
        </Row>
        <Row title="What I work on">
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {work.map(({ title, text }) => (
              <div key={title}>
                <dt className="font-head text-lg font-bold text-primary">{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </Row>
        <Row title="Languages">
          <dl className="flex flex-wrap gap-x-12 gap-y-4">
            {languages.map(({ name, level }) => (
              <div key={name}>
                <dt className="font-head text-lg font-bold text-primary">{name}</dt>
                <dd>{level}</dd>
              </div>
            ))}
          </dl>
        </Row>
      </div>
    </>
  );
}
