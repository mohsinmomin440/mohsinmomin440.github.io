export const PERSONAL_INFO = {
  name: "Mohsinali Momin",
  shortName: "Mohsin",
  initials: "MM",
  role: "Full Stack Developer & App Developer",
  availabilityLabel: "AVAILABLE FOR OPPORTUNITIES",
  greeting: "Hello, I'm Mohsinali Momin.",
  headline: "Crafting Digital Experiences Through Code & Creativity.",
  heroSupporting:
    "I'm a Full Stack Developer and App Developer passionate about creating modern, scalable, and user-friendly digital solutions.",
  brandSupporting:
    "I build modern web applications, scalable backend systems, and powerful mobile experiences that turn ideas into meaningful digital products.",
  identities: [
    "Full Stack Developer",
    "App Developer",
    "Software Developer",
    "Creative Problem Solver",
  ],
  heroLabels: [
    {
      title: "Full Stack Development",
      subtitle: "Web & API Architecture",
    },
    {
      title: "Mobile Applications",
      subtitle: "Android & iOS Experiences",
    },
    {
      title: "Creative Engineering",
      subtitle: "Motion & Clean UI Systems",
    },
  ],
};

export const SOCIAL_LINKS = {
  email: "mohsinmomin440@gmail.com",
  github: "https://github.com/mohsinmomin440",
  githubHandle: "@mohsinmomin440",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/mohsinali-momin-910a64385",
  linkedinHandle: "mohsinali-momin-910a64385",
  // Default generated PDF resume in /public/resume/, overridable via NEXT_PUBLIC_RESUME_URL
  resumePdf: "/resume/Mohsinali-Momin-Resume.pdf",
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL || "",
};

export const RESUME_CONTENT = {
  summary:
    "Full Stack Developer and App Developer building responsive web applications, structured REST APIs, and cross-platform mobile apps with React, Next.js, Node.js, React Native, and Flutter.",
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    focus: "Data Structures, Database Management Systems, Web & Mobile Engineering",
    institution: "CHARUSAT University",
    years: "Final year",
  },
  coreFocus: [
    "Full Stack Web Applications (React.js, Next.js, Tailwind CSS)",
    "Cross-Platform Mobile Apps (Flutter, React Native)",
    "Backend Systems & Databases (Node.js, Express.js, REST APIs, MongoDB, SQL)",
    "Clean UI Engineering, Accessibility & Motion Design",
  ],
};

export const SITE_METADATA = {
  title: "Mohsinali Momin | Full Stack Developer & App Developer",
  siteName: "Mohsinali Momin Portfolio",
  description:
    "Portfolio of Mohsinali Momin — Full Stack Developer and App Developer building modern web applications, scalable backend systems, and thoughtful mobile experiences.",
  keywords: [
    "Mohsinali Momin",
    "Mohsin Momin",
    "Full Stack Developer",
    "App Developer",
    "Software Developer",
    "React",
    "Next.js",
    "React Native",
    "Flutter",
    "Node.js",
  ],
  author: "Mohsinali Momin",
  github: SOCIAL_LINKS.github,
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "About & Philosophy",
  heading: "A Little About Me",
  paragraphs: [
    "I'm Mohsinali Momin, a Full Stack Developer and App Developer dedicated to shaping clear, dependable software across web platforms, mobile devices, and backend services.",
    "My development philosophy centers on clarity before complexity. Every interface should feel effortless to navigate, every API contract predictable, and every underlying data model structured for maintainability as products grow.",
    "When building software, I work from architecture outward — translating product ideas into responsive interfaces, reliable backend workflows, and cohesive user journeys refined through thoughtful motion and attention to detail.",
  ],
  statement:
    "I believe great software combines thoughtful design, reliable engineering, and meaningful user experiences.",
  pillars: [
    {
      id: "web",
      title: "Web Development",
      description:
        "Designing structured, responsive frontend architectures with React, Next.js, and modern CSS systems tailored for speed and accessibility.",
      tags: ["React.js", "Next.js", "Tailwind CSS"],
    },
    {
      id: "mobile",
      title: "Mobile Development",
      description:
        "Creating cross-platform Android and iOS applications that balance native-feeling responsiveness with clean, intuitive user flows.",
      tags: ["React Native", "Flutter", "Cross-Platform"],
    },
    {
      id: "backend",
      title: "Backend Engineering",
      description:
        "Building structured REST APIs, database schemas, and modular server logic engineered for consistency, security, and clean integration.",
      tags: ["Node.js", "Express.js", "MongoDB & SQL"],
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces, component architecture & responsive styling",
    items: [
      { id: "html", name: "HTML", role: "Semantic Markup" },
      { id: "css", name: "CSS", role: "Modern Layout & Grid" },
      { id: "javascript", name: "JavaScript", role: "ES6+ Application Logic" },
      { id: "react", name: "React.js", role: "Component Systems" },
      { id: "nextjs", name: "Next.js", role: "Full-Stack React" },
      { id: "tailwind", name: "Tailwind CSS", role: "Design System Utility" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Server runtimes, routing & service architecture",
    items: [
      { id: "nodejs", name: "Node.js", role: "Server Runtime" },
      { id: "express", name: "Express.js", role: "Web & API Framework" },
      { id: "rest", name: "REST APIs", role: "Structured Endpoints" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description: "Relational & document data modeling",
    items: [
      { id: "mongodb", name: "MongoDB", role: "Document Storage" },
      { id: "sql", name: "SQL", role: "Relational Queries" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Development",
    description: "Cross-platform mobile apps for Android & iOS",
    items: [
      { id: "reactnative", name: "React Native", role: "Native JS Bridge" },
      { id: "flutter", name: "Flutter", role: "Cross-Platform UI" },
    ],
  },
  {
    id: "tools",
    label: "Development Tools",
    description: "Version control, editor & UI design workflow",
    items: [
      { id: "git", name: "Git", role: "Version Control" },
      { id: "github", name: "GitHub", role: "Code Collaboration" },
      { id: "vscode", name: "VS Code", role: "Code Editor" },
      { id: "figma", name: "Figma", role: "Interface Prototyping" },
    ],
  },
];

export const SERVICES = [
  {
    number: "01",
    id: "fullstack-web",
    title: "Full Stack Web Development",
    description:
      "Building modern, responsive, and scalable web applications.",
    highlights: ["Next.js & React Architecture", "End-to-End Integration", "Performance & SEO"],
  },
  {
    number: "02",
    id: "mobile-app",
    title: "Mobile App Development",
    description:
      "Creating user-friendly Android and iOS applications.",
    highlights: ["React Native & Flutter", "Smooth Touch Navigation", "Consistent Cross-Platform UI"],
  },
  {
    number: "03",
    id: "backend-api",
    title: "Backend & API Development",
    description:
      "Developing reliable backend systems, database integrations, and APIs.",
    highlights: ["Node.js & Express.js", "RESTful Service Design", "MongoDB & SQL Modeling"],
  },
  {
    number: "04",
    id: "ui-implementation",
    title: "UI Implementation",
    description:
      "Turning creative designs into responsive, polished interfaces.",
    highlights: ["Figma to Production Code", "Motion & Micro-Interactions", "Accessible Component Craft"],
  },
];

export const PROJECT_CATEGORIES = [
  "All Projects",
  "Web Applications",
  "Mobile Applications",
  "Full Stack",
];

export const PROJECTS = [
  {
    id: "clientflow",
    title: "ClientFlow",
    category: "Full Stack",
    secondaryCategories: ["Web Applications"],
    featured: true,
    statusLabel: "Open Source Repository",
    summary:
      "A multi-tenant CRM where each company manages its leads, customers, deals and follow-ups in its own workspace.",
    description:
      "ClientFlow covers the path from a new lead to a closed deal. Teams work from shared customer profiles and a drag-and-drop pipeline, with role-based permissions and separate data for every organization.",
    image: "/images/projects/clientflow.webp",
    imageAlt: "ClientFlow CRM home page",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    githubUrl: "https://github.com/mohsinmomin440/ClientFlow",
    liveUrl: "https://clientflow-crm-pi.vercel.app",
    highlights: [
      "Seven-stage Kanban deal pipeline with drag and drop",
      "Role-based access control and isolated company workspaces",
      "Lead conversion, follow-up reminders and analytics with CSV export",
    ],
  },
  {
    id: "studymate-ai",
    title: "StudyMate AI",
    category: "Mobile Applications",
    featured: false,
    statusLabel: "Open Source Repository",
    summary:
      "An AI study partner for Android that summarises notes, answers questions about your PDFs, makes flashcards and plans your study time.",
    description:
      "Built with Flutter, Supabase and Google Gemini, StudyMate AI brings notes, tasks, exams and focus sessions into one app. Answers come from the student's own notes, and database rules keep each account's data private.",
    image: "/images/projects/studymate-ai.webp",
    imageAlt: "StudyMate AI home, focus timer and subjects screens",
    techStack: ["Flutter", "Dart", "Supabase", "Google Gemini"],
    githubUrl: "https://github.com/mohsinmomin440/studymate-ai",
    liveUrl: "https://github.com/mohsinmomin440/studymate-ai/releases/latest",
    liveLabel: "Download App",
    highlights: [
      "AI summaries and key points from notes and PDFs",
      "Flashcards with spaced repetition and AI study timetables",
      "Pomodoro focus timer, study streaks and progress stats",
    ],
  },
  {
    id: "pocketly",
    title: "Pocketly",
    category: "Mobile Applications",
    featured: false,
    statusLabel: "Open Source Repository",
    summary:
      "A private, offline expense tracker and budget app with multiple accounts, recurring payments, insights and an app lock.",
    description:
      "Pocketly stores everything in a local SQLite database and does not request internet access. It covers daily spending, budgets, transfers between accounts and monthly analysis, with no sign-up, ads or tracking.",
    image: "/images/projects/pocketly.webp",
    imageAlt: "Pocketly expense tracker overview screen on a phone",
    techStack: ["Flutter", "Dart", "SQLite", "Material 3"],
    githubUrl: "https://github.com/mohsinmomin440/pocketly-expense-tracker",
    liveUrl: "https://pocketly-98p.pages.dev",
    liveLabel: "Visit Website",
    highlights: [
      "Budgets, recurring transactions and transfers between accounts",
      "PIN and biometric app lock, with CSV export and JSON backup",
      "14 languages, including right-to-left Arabic, and 43 currencies",
    ],
  },
  {
    id: "finance-tracker",
    title: "Finance Tracker",
    category: "Web Applications",
    featured: false,
    statusLabel: "Open Source Repository",
    summary:
      "A modern personal finance web application with expense tracking, monthly budgets, and visual cashflow analytics engineered for everyday clarity.",
    description:
      "Designed around fast transaction logging and structured monthly budgeting, Finance Tracker presents income vs. spending curves, category allocation limits, and responsive dashboard cards inside a clean component architecture.",
    image: "/images/projects/finance-tracker.webp",
    imageAlt: "Finance Tracker light-theme web dashboard UI preview",
    techStack: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
    githubUrl: "https://github.com/mohsinmomin440/finance-tracker",
    liveUrl: "",
    highlights: [
      "Category-level monthly budget progress bars and cashflow charts",
      "Responsive layout tailored for desktop and mobile browsers",
      "Modular React component state for immediate expense updates",
    ],
  },
  {
    id: "rem-aio",
    title: "REM-AIO",
    category: "Full Stack",
    featured: false,
    statusLabel: "Open Source Repository",
    summary:
      "All-in-one modular Discord automation system engineered with asynchronous Python architecture, dynamic extension loading, and automated moderation.",
    description:
      "Architected around discord.py 2.x and asyncio, REM-AIO organizes slash command trees, server moderation rules, and event listeners into hot-reloadable extension modules.",
    image: "/images/projects/rem-aio.webp",
    imageAlt: "REM-AIO modular automation control interface preview",
    techStack: ["Python", "discord.py", "Asyncio", "Modular Extensions"],
    githubUrl: "https://github.com/mohsinmomin440/REM-AIO",
    liveUrl: "",
    highlights: [
      "Custom asynchronous bot client with dynamic extension lifecycle",
      "Structured slash command routing and permission checks",
      "Automated server moderation and event audit pipelines",
    ],
  },
];

export const JOURNEY_ITEMS = [
  {
    id: "education",
    phase: "01",
    category: "Education",
    timeframe: "Final year",
    title: "Bachelor of Computer Applications (BCA)",
    subtitle: "CHARUSAT University",
    description:
      "Studying core computer science, including data structures, database management and software engineering, alongside hands-on web and mobile projects.",
    tags: ["Core CS", "Data Structures", "DBMS"],
  },
  {
    id: "learning",
    phase: "02",
    category: "Learning Journey",
    timeframe: "Continuous Growth",
    title: "Full Stack & Cross-Platform Craft",
    subtitle: "Web Architecture, APIs & Mobile Ecosystems",
    description:
      "Focused exploration across modern JavaScript, React, Next.js, Node.js, relational and document databases, alongside cross-platform mobile development with React Native and Flutter.",
    tags: ["Web Systems", "REST APIs", "Mobile UI"],
  },
  {
    id: "projects-phase",
    phase: "03",
    category: "Personal Projects",
    timeframe: "Hands-On Building",
    title: "Shipping Practical Digital Products",
    subtitle: "Web, Mobile & Automation Repositories",
    description:
      "Turning ideas into functional codebases — from web apps like ClientFlow and mobile apps like StudyMate AI and Pocketly to modular automation with REM-AIO.",
    tags: ["Full Stack", "Flutter", "Open Source"],
  },
];

export const CONTACT_CONTENT = {
  eyebrow: "Get in Touch",
  heading: "Let's Create Something Meaningful.",
  supporting:
    "Have an interesting project or an opportunity in mind? Let's connect and build something great.",
  formLabels: {
    name: "Full Name",
    email: "Email Address",
    subject: "Subject",
    message: "Message",
    submit: "Send Message",
    sending: "Sending Message...",
  },
};
