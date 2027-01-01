// All personal text lives here. Edit this file to update the site.
import type { IconType } from "react-icons";
import {
  LuBriefcase, LuCodeXml, LuFileText, LuFolderGit2, LuGlobe, LuHouse, LuImage,
  LuLayoutGrid, LuMail, LuMapPinned, LuSchool, LuSmartphone, LuSparkles,
  LuUser, LuWallet,
} from "react-icons/lu";

export const me = {
  name: "Mohsinali Momin",
  role: "Full Stack Developer",
  location: "Vaso, Kheda, Gujarat, India",
  email: "mominmohsinali3245@gmail.com",
  github: "https://github.com/mohsinmomin440",
  linkedin: "https://www.linkedin.com/in/mohsinali-momin-910a64385",
  url: "https://mohsinmomin440.github.io", // Address of the published site, used for share previews and the sitemap.
  cv: "/Mohsinali_Momin_CV.pdf",
  now: "I currently work as a web developer at Morphic IT Solutions.",
};

// `tab` puts a page in the bottom bar on phones (four fit); the others go under "More".
export const nav: { href: string; label: string; icon: IconType; tab?: boolean }[] = [
  { href: "/", label: "Home", icon: LuHouse, tab: true },
  { href: "/about", label: "About", icon: LuUser },
  { href: "/skills", label: "Skills", icon: LuCodeXml, tab: true },
  { href: "/projects", label: "Projects", icon: LuLayoutGrid, tab: true },
  { href: "/experience", label: "Experience", icon: LuBriefcase, tab: true },
  { href: "/cv", label: "CV", icon: LuFileText },
  { href: "/contact", label: "Contact", icon: LuMail },
];

type Fact = { icon: IconType; big: string; small: string };

export const facts: Fact[] = [
  { icon: LuGlobe, big: "5", small: "Live websites" },
  { icon: LuSmartphone, big: "3", small: "Mobile apps" },
  { icon: LuFolderGit2, big: "40+", small: "GitHub repositories" },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  short: "BCA student at CHARUSAT",
  school: "Charotar University of Science and Technology (CHARUSAT), Changa",
  years: "2024 to 2027, pursuing",
};

export const languages = [
  { name: "Gujarati", level: "Native" },
  { name: "Hindi", level: "Fluent" },
  { name: "English", level: "Proficient" },
];

export type Website = {
  name: string;
  text: string;
  image: string;
  phone: string;
  points: { title: string; text: string }[];
  stack: string[];
  live: string;
  code: string;
};

export const websites: Website[] = [
  {
    name: "ClientFlow",
    text: "A CRM where each company manages its own leads, customers and deals.",
    image: "/projects/clientflow.webp",
    phone: "/projects/clientflow-phone.webp",
    points: [
      { title: "Deal pipeline", text: "with drag and drop between stages." },
      { title: "Roles and permissions", text: "for admins, managers and employees." },
      { title: "Separate workspaces", text: "so companies never see each other's data." },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    live: "https://clientflow-crm-pi.vercel.app",
    code: "https://github.com/mohsinmomin440/ClientFlow",
  },
  {
    name: "NEXORA",
    text: "Sixteen browser tools with an AI studio and a personal workspace.",
    image: "/projects/nexora.webp",
    phone: "/projects/nexora-phone.webp",
    points: [
      { title: "Tools without login", text: "such as a BMI calculator and a QR code generator." },
      { title: "AI studio", text: "with checked input and rate limits on the server." },
      { title: "Admin panel", text: "protected by user role." },
    ],
    stack: ["Next.js", "TypeScript", "Supabase"],
    live: "https://nexora-hub-io.vercel.app",
    code: "https://github.com/mohsinmomin440/nexora-studio",
  },
  {
    name: "Resume Builder",
    text: "Fill in a form, see the real PDF as you type, and download it.",
    image: "/projects/resume-builder.webp",
    phone: "/projects/resume-builder-phone.webp",
    points: [
      { title: "Live PDF preview", text: "that is the same file you download." },
      { title: "Job match", text: "that shows which skills a job description asks for and the resume lacks." },
      { title: "Guest or GitHub sign-in", text: "with saved resumes and share links for accounts." },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    live: "https://resume-builder-eta-jade.vercel.app",
    code: "https://github.com/mohsinmomin440/resume-builder",
  },
  {
    name: "Aman Resin Art",
    text: "Website for handmade resin gifts.",
    image: "/projects/resin.webp",
    phone: "/projects/resin-phone.webp",
    points: [
      { title: "Shop and gallery", text: "that show the full collection." },
      { title: "Custom piece builder", text: "for personal orders." },
      { title: "Responsive", text: "on phones, tablets and computers." },
    ],
    stack: ["React.js", "Tailwind CSS"],
    live: "https://aman-resin-art-tau.vercel.app",
    code: "https://github.com/mohsinmomin440/resin-art-decore",
  },
  {
    name: "Royal Temple Invite",
    text: "A wedding invitation template that opens with 3D temple doors.",
    image: "/projects/temple.webp",
    phone: "/projects/temple-phone.webp",
    points: [
      { title: "Page-by-page swiping", text: "through nine illustrated pages." },
      { title: "Animation and music", text: "with falling petals." },
      { title: "Easy to edit", text: "because all text is in one file." },
    ],
    stack: ["React.js", "Framer Motion", "Tailwind CSS"],
    live: "https://mohsinmomin440.github.io/royal-temple-wedding-invite/",
    code: "https://github.com/mohsinmomin440/royal-temple-wedding-invite",
  },
];

export type App = {
  name: string;
  field: string;
  kind: string;
  icon: IconType;
  image?: string;
  text: string;
  parts: { title: string; text: string }[];
  stack: string[];
  links: { href: string; label: string }[]; // The first one is the main button.
};

export const apps: App[] = [
  {
    name: "StudyMate AI",
    field: "Study companion",
    kind: "Android",
    icon: LuSparkles,
    image: "/projects/studymate.webp",
    text: "An AI study partner that summarises notes, answers questions about your PDFs and makes flashcards.",
    parts: [
      { title: "AI notes", text: "Summaries and key points" },
      { title: "Flashcards", text: "Spaced repetition" },
      { title: "Study planner", text: "Daily or weekly timetable" },
      { title: "Focus timer", text: "Pomodoro and streaks" },
    ],
    stack: ["Flutter", "Dart", "Supabase", "Google Gemini"],
    links: [
      { href: "https://github.com/mohsinmomin440/studymate-ai/releases/latest", label: "Download for Android" },
      { href: "https://github.com/mohsinmomin440/studymate-ai", label: "View code" },
    ],
  },
  {
    name: "TripMate",
    field: "Group travel",
    kind: "Android",
    icon: LuMapPinned,
    image: "/projects/tripmate.webp",
    text: "A trip planner for friends, with daily plans, routes on a map and shared expenses.",
    parts: [
      { title: "Day plans", text: "Stops you can drag into order" },
      { title: "Maps", text: "Driving routes, time and distance" },
      { title: "Shared expenses", text: "Who owes whom, worked out" },
      { title: "Offline", text: "Trips and saved maps without internet" },
    ],
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
    links: [{ href: "https://github.com/mohsinmomin440/tripmate", label: "View code" }],
  },
  {
    name: "Pocketly",
    field: "Personal finance",
    kind: "Android and iOS",
    icon: LuWallet,
    image: "/projects/pocketly.webp",
    text: "A private expense tracker that works offline, so money data never leaves the phone.",
    parts: [
      { title: "Budgets", text: "Monthly, weekly or yearly" },
      { title: "Accounts", text: "Cash, bank and cards" },
      { title: "Insights", text: "Charts and daily averages" },
      { title: "Privacy", text: "No sign-up, no ads" },
    ],
    stack: ["Flutter", "Dart"],
    links: [
      { href: "https://pocketly-98p.pages.dev", label: "Visit website" },
      { href: "https://github.com/mohsinmomin440/pocketly-expense-tracker", label: "View code" },
    ],
  },
  {
    name: "Photonest",
    field: "Image editing",
    kind: "Windows desktop",
    icon: LuImage,
    image: "/projects/photonest.webp",
    text: "A layered image editor for the desktop, with its own engine for blending, brushes and filters.",
    parts: [
      { title: "Layers", text: "Masks, groups, 12 blend modes" },
      { title: "Painting", text: "Brushes, healing, clone stamp" },
      { title: "Filters", text: "Levels, curves and blurs" },
      { title: "Project files", text: "Saving and crash recovery" },
    ],
    stack: ["Java 21", "JavaFX 21", "AtlantaFX", "Jackson", "Maven", "JUnit 5"],
    links: [
      { href: "https://github.com/mohsinmomin440/photonest-javafx/releases/latest", label: "Download for Windows" },
      { href: "https://github.com/mohsinmomin440/photonest-javafx", label: "View code" },
    ],
  },
  {
    name: "CampusCore ERP",
    field: "University management",
    kind: "Web application",
    icon: LuSchool,
    text: "One system for admissions, attendance and academics, built for more than one university.",
    parts: [
      { title: "User roles", text: "Eight, from student to admin" },
      { title: "Attendance", text: "Manual or by QR code" },
      { title: "Admissions", text: "Online form and documents" },
      { title: "Security", text: "Row-level database rules" },
    ],
    stack: ["React.js", "Tailwind CSS", "Supabase"],
    links: [{ href: "https://github.com/mohsinmomin440/campus-core-erp", label: "View code" }],
  },
];

// The four projects on the home page.
export type Featured = {
  name: string;
  text: string;
  stack: string[];
  href: string;
  code?: string;
  image?: string;
  phone?: string;
  icon?: IconType; // Shown when there is no screenshot.
};

export const featured: Featured[] = [
  { ...websites[0], href: websites[0].live },
  {
    name: "StudyMate AI",
    text: apps[0].text,
    stack: ["Flutter", "Supabase", "Google Gemini"],
    href: "/projects#studymate-ai",
    image: apps[0].image,
  },
  { ...websites[1], href: websites[1].live },
  {
    name: "Photonest",
    text: apps[3].text,
    stack: ["Java 21", "JavaFX 21"],
    href: "/projects#photonest",
    image: apps[3].image,
  },
];

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");
