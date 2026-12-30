import type { IconType } from "react-icons";
import { LuMonitor, LuPalette, LuServer, LuSmartphone, LuWrench } from "react-icons/lu";

export type SkillGroup = {
  title: string;
  icon: IconType;
  items: { name: string; logo: string; text: string }[];
};

// `logo` is a file name in public/logos.
export const stack: SkillGroup[] = [
  {
    title: "Frontend",
    icon: LuMonitor,
    items: [
      { name: "React.js", logo: "react", text: "Reusable components behind most of my web projects." },
      { name: "Next.js", logo: "nextjs", text: "Complete web apps such as ClientFlow and NEXORA." },
      { name: "JavaScript", logo: "javascript", text: "Interactive pages that load live data from REST APIs." },
      { name: "TypeScript", logo: "typescript", text: "Typed code in ClientFlow, NEXORA and this website." },
    ],
  },
  {
    title: "Backend",
    icon: LuServer,
    items: [
      { name: "Supabase", logo: "supabase", text: "Login, database and file storage for my apps." },
      { name: "PostgreSQL", logo: "postgresql", text: "The database behind ClientFlow." },
      { name: "Prisma", logo: "prisma", text: "Connects ClientFlow to its database." },
      { name: "REST APIs", logo: "api", text: "Carry data between the server and the screen." },
      { name: "C#", logo: "csharp", text: "The ASP.NET code behind ShopSphere." },
      { name: "SQL Server", logo: "sqlserver", text: "The database behind ShopSphere." },
    ],
  },
  {
    title: "Mobile and desktop",
    icon: LuSmartphone,
    items: [
      { name: "Flutter", logo: "flutter", text: "The StudyMate AI and Pocketly mobile apps." },
      { name: "Dart", logo: "dart", text: "The language behind my Flutter apps." },
      { name: "React Native", logo: "react", text: "Mobile apps with the React way of working." },
      { name: "Java", logo: "java", text: "The language behind Photonest." },
      { name: "JavaFX", logo: "java", text: "The Photonest desktop image editor." },
    ],
  },
  {
    title: "Design",
    icon: LuPalette,
    items: [
      { name: "Tailwind CSS", logo: "tailwindcss", text: "Responsive layouts that stay close to the design." },
      { name: "Figma", logo: "figma", text: "Wireframes and layouts before I write the code." },
      { name: "HTML", logo: "html5", text: "The structure of every page I build." },
      { name: "CSS", logo: "css3", text: "Layout, hover effects and animation." },
      { name: "Bootstrap", logo: "bootstrap", text: "Ready-made parts for quick layouts." },
    ],
  },
];

export const tools: SkillGroup = {
  title: "Tools",
  icon: LuWrench,
  items: [
    { name: "Git", logo: "git", text: "Version history for my projects." },
    { name: "GitHub", logo: "github", text: "Where my code is published." },
    { name: "Vitest", logo: "vitest", text: "Unit tests for ClientFlow." },
    { name: "Playwright", logo: "playwright", text: "Browser tests for ClientFlow." },
  ],
};
