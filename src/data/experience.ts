import type { IconType } from "react-icons";
import { LuImage, LuMonitor, LuServer, LuSmartphone, LuSparkles } from "react-icons/lu";

export type Work = {
  company: string;
  place: string;
  about: string;
  role?: string;
  dates?: string;
  points?: string[];
};

// Jobs and internships. Add `role`, `dates` and `points` and they appear on the site.
export const work: Work[] = [
  { company: "Morphic IT Solutions", role: "Web Developer", dates: "June 2026 to present", place: "Ahmedabad, Gujarat", about: "Software company", points: ["Build new websites, and find and fix bugs to keep them working well."] },
];

export type Experience = {
  title: string;
  icon: IconType;
  tools: string;
  points: string[];
  seen: { label: string; href: string }[];
};

export const experience: Experience[] = [
  {
    title: "Frontend development",
    icon: LuMonitor,
    tools: "React.js, Next.js, TypeScript, Tailwind CSS",
    points: [
      "Built and published two responsive websites that anyone can open.",
      "Built a form with a live PDF preview and a job match check for Resume Builder.",
      "Turn Figma layouts into reusable components, with animation in Framer Motion.",
      "Check forms with React Hook Form and Zod before any data is sent.",
    ],
    seen: [
      { label: "TeamFlow", href: "/projects#teamflow" },
      { label: "Resume Builder", href: "/projects#resume-builder" },
    ],
  },
  {
    title: "Full-stack web apps",
    icon: LuServer,
    tools: "PostgreSQL, Prisma, Supabase, REST APIs",
    points: [
      "Built login, user roles and permissions for a project management app and a university system.",
      "Kept each university's data separate inside one database.",
      "Wrote automated tests with Vitest and Playwright.",
    ],
    seen: [
      { label: "TeamFlow", href: "/projects#teamflow" },
      { label: "CampusCore ERP", href: "/projects#campuscore-erp" },
    ],
  },
  {
    title: "Mobile apps",
    icon: LuSmartphone,
    tools: "Flutter, Dart, React Native",
    points: [
      "Released StudyMate AI as an Android app that can be downloaded from GitHub.",
      "Built Pocketly, an expense tracker that works offline in 14 languages.",
      "Built TripMate, a group trip planner with maps and shared expenses, in React Native.",
      "Added reminders, app lock, charts and data backup.",
    ],
    seen: [
      { label: "StudyMate AI", href: "/projects#studymate-ai" },
      { label: "Pocketly", href: "/projects#pocketly" },
      { label: "TripMate", href: "/projects#tripmate" },
    ],
  },
  {
    title: "Desktop software",
    icon: LuImage,
    tools: "Java 21, JavaFX 21, SQLite, Maven, JUnit",
    points: [
      "Released Hotel Manager, which runs several hotels offline, with bookings, bills and staff roles.",
      "Wrote 25 automated tests for its booking, billing, access and backup rules.",
      "Released Photonest, a layered image editor for Windows that can be downloaded from GitHub.",
      "Wrote the blending, brush, selection and filter code of Photonest without an image library.",
      "Added undo for every edit, project files and recovery after a crash in Photonest.",
    ],
    seen: [
      { label: "Hotel Manager", href: "/projects#hotel-manager" },
      { label: "Photonest", href: "/projects#photonest" },
    ],
  },
  {
    title: "AI features",
    icon: LuSparkles,
    tools: "Google Gemini, Supabase Edge Functions",
    points: [
      "Added note summaries, flashcards and study plans to StudyMate AI.",
      "Built a chat that answers questions only from the user's own notes.",
      "Kept API keys on the server and limited how often each user can send requests.",
    ],
    seen: [
      { label: "StudyMate AI", href: "/projects#studymate-ai" },
      { label: "TeamFlow", href: "/projects#teamflow" },
    ],
  },
];
