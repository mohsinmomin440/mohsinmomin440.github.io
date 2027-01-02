// All personal text lives here. Edit this file to update the site.
import type { IconType } from "react-icons";
import {
  LuBriefcase, LuCodeXml, LuFileText, LuFolderGit2, LuGlobe, LuHotel, LuHouse, LuImage,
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
  { icon: LuGlobe, big: "2", small: "Live websites" },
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
    name: "TeamFlow",
    text: "A live task board for teams that shows whether a project will finish before its deadline.",
    image: "/projects/teamflow.webp",
    phone: "/projects/teamflow-phone.webp",
    points: [
      { title: "Live board", text: "where teammates see a task move without reloading." },
      { title: "Finish forecast", text: "worked out from the tasks finished in the last 14 days." },
      { title: "AI planner", text: "that turns a goal into tasks you can edit before adding." },
    ],
    stack: ["React.js", "Node.js", "PostgreSQL", "Prisma"],
    live: "https://teamflow-ten-phi.vercel.app",
    code: "https://github.com/mohsinmomin440/TeamFlow",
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
    name: "Hotel Manager",
    field: "Hotel management",
    kind: "Windows desktop",
    icon: LuHotel,
    image: "/projects/hotel-manager.webp",
    text: "An offline desktop app that runs several hotels from one computer, from booking to final bill.",
    parts: [
      { title: "Bookings", text: "Room board, calendar and no double booking" },
      { title: "Billing", text: "Tax, discounts, refunds and PDF invoices" },
      { title: "Staff roles", text: "Owner, manager and receptionist" },
      { title: "Reports and backups", text: "CSV export and daily copies" },
    ],
    stack: ["Java 21", "JavaFX 21", "SQLite", "AtlantaFX", "Maven", "JUnit 6"],
    links: [
      { href: "https://github.com/mohsinmomin440/hotel-manager/releases/latest", label: "Download for Windows" },
      { href: "https://github.com/mohsinmomin440/hotel-manager", label: "View code" },
    ],
  },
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
  action?: string; // Button text for the first project, "Visit website" if left out.
  code?: string;
  image?: string;
  phone?: string;
  icon?: IconType; // Shown when there is no screenshot.
};

export const featured: Featured[] = [
  {
    name: "Hotel Manager",
    text: apps[0].text,
    stack: ["Java 21", "JavaFX 21", "SQLite"],
    href: apps[0].links[0].href,
    action: apps[0].links[0].label,
    code: apps[0].links[1].href,
    image: apps[0].image,
  },
  {
    name: "StudyMate AI",
    text: apps[1].text,
    stack: ["Flutter", "Supabase", "Google Gemini"],
    href: "/projects#studymate-ai",
    image: apps[1].image,
  },
  { ...websites[0], href: websites[0].live },
  {
    name: "Photonest",
    text: apps[4].text,
    stack: ["Java 21", "JavaFX 21"],
    href: "/projects#photonest",
    image: apps[4].image,
  },
];

export const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");
