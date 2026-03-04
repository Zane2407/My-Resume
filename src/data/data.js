export const NAV_LINKS = [
  { label: "skills", href: "#skills" },
  { label: "projects", href: "#projects" },
  { label: "blog", href: "#blog" },
  { label: "contact", href: "#contact" },
];

export const SKILLS = [
  "html","css","js","ts","react","nextjs","vue","tailwind",
  "nodejs","express","graphql","prisma","mongodb","postgresql",
  "firebase","supabase","python","git","github","vscode",
  "figma","vercel","docker","postman",
];

export const PROJECTS = [
  {
    title: "PortfolioAI",
    desc: "An AI-powered portfolio builder that generates personalized developer portfolios from a simple JSON config. Supports 10+ themes, real-time preview, and one-click Vercel deploy.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI", "Vercel"],
    color: "#6ee7b7",
  },
  {
    title: "DevTracker",
    desc: "A productivity dashboard for developers that aggregates GitHub commits, LeetCode stats, and Wakatime coding hours into a single beautiful interface.",
    tags: ["React", "TypeScript", "Recharts", "REST APIs", "Supabase"],
    color: "#93c5fd",
  },
  {
    title: "NoteSync",
    desc: "A real-time collaborative note-taking app built for engineering students. Supports markdown, LaTeX, code blocks, and instant sharing — serving 800+ active users.",
    tags: ["Next.js", "Firebase", "Tailwind CSS", "React", "Radix UI"],
    color: "#f9a8d4",
  },
  {
    title: "CodeRoom",
    desc: "A browser-based collaborative IDE supporting 40+ languages with AI code review, live chat, and execution sandboxing powered by Judge0.",
    tags: ["React", "TypeScript", "WebSockets", "Judge0 API", "Gemini AI"],
    color: "#fde68a",
  },
  {
    title: "LinkVault",
    desc: "Smart bookmarking tool that auto-categorizes saved links using AI, fetches rich metadata, and surfaces relevant links based on your current project context.",
    tags: ["Vue 3", "TypeScript", "Nuxt", "PostgreSQL", "Microlink API"],
    color: "#c4b5fd",
  },
  {
    title: "RecruitFlow",
    desc: "An ATS-friendly resume optimizer that analyzes job descriptions and rewrites your resume bullets to maximize keyword match scores.",
    tags: ["Next.js", "Prisma", "NextAuth.js", "Gemini AI", "PostgreSQL"],
    color: "#6ee7b7",
  },
];

export const EXPERIENCE = [
  {
    role: "Frontend Developer Intern",
    company: "TechCorp AI",
    period: "Sept 2024 – Nov 2024",
    location: "San Francisco, CA (Remote)",
    desc: "Built intuitive dashboards and observability tools for an AI-powered testing platform. Contributed to a React component library used by 60+ enterprise customers.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "AI Integration"],
    initial: "T",
  },
  {
    role: "Software Development Intern",
    company: "HealthStart Pvt Ltd",
    period: "July 2024 – Sept 2024",
    location: "Bangalore, India",
    desc: "Developed multi-tenant landing pages and lead generation flows for healthcare clients. Integrated Google Ads tracking, push notifications, and live chat widgets.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Google Ads"],
    initial: "H",
  },
];

export const BLOGS = [
  {
    title: "Postman vs curl: A Complete Beginner's Guide to API Testing",
    excerpt: "You've just built a backend API. Testing it manually via browser is a pain. You want quick, reliable, repeatable testing. That's where tools like Postman and curl come in...",
    date: "Aug 3, 2025",
    readTime: "4 min read",
  },
  {
    title: "Top 50 Node.js Interview Questions and Answers",
    excerpt: "Node.js is a runtime environment built on Chrome's V8 JavaScript engine. It executes JavaScript code outside the browser and uses an event-driven, non-blocking I/O model...",
    date: "Jul 28, 2025",
    readTime: "6 min read",
  },
  {
    title: "Understanding React Server Components in Depth",
    excerpt: "React Server Components fundamentally change how we think about data fetching and rendering. This guide walks through practical patterns for using RSC in production apps...",
    date: "Jul 20, 2025",
    readTime: "5 min read",
  },
];

export const LEETCODE = {
  solved: 248,
  total: 3860,
  rank: "567,463",
  easy: { solved: 123, total: 929 },
  medium: { solved: 115, total: 2019 },
  hard: { solved: 10, total: 912 },
  recent: [
    { title: "Find Peak Element", status: "Accepted", date: "04.11.25" },
    { title: "Make The String Great", status: "Accepted", date: "13.08.25" },
    { title: "Maximum Unique Subarray Sum", status: "Accepted", date: "25.07.25" },
    { title: "Convert Binary Linked List to Int", status: "Accepted", date: "14.07.25" },
  ],
};