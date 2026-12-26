export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Agents" | "E-Commerce" | "Web Apps";
  shortTag: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl?: string;
  screenshot: string;
  featured?: boolean;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  skills: { name: string; tag?: string }[];
}

export interface JourneyItem {
  period: string;
  type: "Education" | "Milestone" | "Certification";
  title: string;
  organization: string;
  description: string;
  credentialCode?: string;
}

export const PROFILE = {
  name: "Suraj Kumar",
  shortLogo: "SK.",
  title: "Aspiring AI Engineer & Creative Developer",
  tagline: "Aspiring AI Engineer",
  education: "B.Tech in Artificial Intelligence & Machine Learning",
  year: "2nd Year (Ongoing)",
  college: "JB Knowledge Park, Faridabad, Haryana, India",
  school: "VM Sr. Sec. School",
  location: "Faridabad, Haryana, India",
  email: "sk920232967@gmail.com",
  phone: "+91 9773741917",
  linkedin: "https://www.linkedin.com/in/suraj-kumar-978167368",
  github: "https://github.com/sk920232967-cmyk",
  resumePath: "/Suraj-Kumar-Resume.pdf",
  portraitPath: "/images/suraj-portrait.jpg",
  intro:
    "I am Suraj Kumar, an aspiring AI Engineer and creative developer passionate about building modern web experiences, intelligent applications, and AI-powered solutions. I enjoy turning ideas into practical digital products using technology, creativity, and problem-solving.",
};

export const MARQUEE_ITEMS = [
  "AI ENGINEERING",
  "WEB DEVELOPMENT",
  "CREATIVE THINKING",
  "PYTHON",
  "JAVASCRIPT",
  "BUILDING THE FUTURE",
];

export const STATS = [
  { value: "10+", label: "Public GitHub Repositories" },
  { value: "9+", label: "Live Deployed Applications" },
  { value: "5", label: "Verified AI & Python Certifications" },
  { value: "2nd Year", label: "B.Tech AIML Undergraduate" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    number: "01.",
    title: "Programming",
    subtitle: "Core languages for problem-solving, systems, and data",
    skills: [
      { name: "Python", tag: "AI & Scripting" },
      { name: "JavaScript", tag: "Web & Async" },
      { name: "C", tag: "Foundations" },
      { name: "C++", tag: "DSA & Logic" },
      { name: "SQL", tag: "Relational Data" },
    ],
  },
  {
    id: "data-science",
    number: "02.",
    title: "Data Science",
    subtitle: "Numerical computing and structured data manipulation",
    skills: [
      { name: "NumPy", tag: "Arrays & Math" },
      { name: "Pandas", tag: "DataFrames" },
    ],
  },
  {
    id: "web-development",
    number: "03.",
    title: "Web Development",
    subtitle: "Responsive interfaces, backend APIs, and modern web apps",
    skills: [
      { name: "HTML", tag: "Semantic" },
      { name: "CSS", tag: "Modern Layouts" },
      { name: "JavaScript", tag: "ES6+ & DOM" },
      { name: "Node.js", tag: "Backend Runtime" },
      { name: "React", tag: "UI Architecture" },
    ],
  },
  {
    id: "ai-tools",
    number: "04.",
    title: "AI Development Tools",
    subtitle: "Agentic coding workflows and LLM-assisted engineering",
    skills: [
      { name: "Claude Code", tag: "Agentic CLI" },
      { name: "Google Antigravity", tag: "AI Workspace" },
      { name: "GitHub Copilot", tag: "Pair Coding" },
    ],
  },
  {
    id: "design-tools",
    number: "05.",
    title: "Design Tools",
    subtitle: "Visual craft, UI prototyping, and digital media",
    skills: [
      { name: "Figma", tag: "UI/UX & Systems" },
      { name: "Photoshop", tag: "Visual Editing" },
      { name: "Canva", tag: "Brand Assets" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gravity-ai",
    title: "Gravity AI",
    category: "AI & Agents",
    shortTag: "Featured AI Assistant",
    description:
      "Modern neumorphic AI assistant powered by the Google Gemini API, engineered with an Express backend, security hardening (Helmet & rate limiting), file uploads, and desktop packaging support.",
    techStack: ["TypeScript", "Google Gemini API", "Express", "Electron", "Helmet"],
    liveUrl: "https://gravity-ten-rouge.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/GRAVITY",
    screenshot: "/projects/gravity.png",
    featured: true,
    highlights: [
      "Powered by @google/genai SDK",
      "Rate-limited Express API with Helmet",
      "Neumorphic dark-light interactive UI",
    ],
  },
  {
    id: "olivia-ai",
    title: "Olivia AI",
    category: "AI & Agents",
    shortTag: "Personal AI Assistant",
    description:
      "Personal AI assistant focused on interactive, smart everyday user assistance with a clean, responsive neumorphic interface.",
    techStack: ["HTML", "CSS", "JavaScript", "AI Integration"],
    liveUrl: "https://olivia-one-weld.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/olivia",
    screenshot: "/projects/olivia.png",
    highlights: ["Conversational assistance", "Neumorphic UI design"],
  },
  {
    id: "english-buddy-ai",
    title: "English Buddy AI",
    category: "AI & Agents",
    shortTag: "AI Language Coach",
    description:
      "Interactive web platform helping learners practice speaking and learning English through real-time AI-guided conversations powered by Gemini.",
    techStack: ["TypeScript", "React", "Express", "Tailwind CSS", "Gemini API"],
    liveUrl: "https://english-buddy-ai-mocha.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/english-buddy-ai",
    screenshot: "/projects/english-buddy.png",
    highlights: ["Interactive speaking practice", "Full-stack React + Express"],
  },
  {
    id: "lifepilot-ai",
    title: "LifePilot AI",
    category: "AI & Agents",
    shortTag: "AI Productivity",
    description:
      "TypeScript-based AI assistant web application built to streamline daily planning, guidance, and smart task workflows.",
    techStack: ["TypeScript", "Next.js / React", "AI Workflows"],
    liveUrl: "https://lifepilot-ai-tan.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/lifepilot-ai",
    screenshot: "/projects/lifepilot.png",
    highlights: ["Smart workflow assistance", "Deployed on Vercel"],
  },
  {
    id: "scoop-fashion",
    title: "Scoop — Fashion E-Commerce",
    category: "E-Commerce",
    shortTag: "3D Clothing Brand",
    description:
      "Interactive 3D clothing brand and multi-category fashion e-commerce platform featuring smooth Framer Motion transitions and modern editorial product browsing.",
    techStack: ["TypeScript", "React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://style-clothes.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/style-clothes",
    screenshot: "/projects/style-clothes.png",
    highlights: ["Animated product showcase", "Multi-category apparel catalog"],
  },
  {
    id: "relap",
    title: "Relap — Used Laptop Store",
    category: "E-Commerce",
    shortTag: "Pre-Owned Tech Marketplace",
    description:
      "Full-stack marketplace for browsing, listing, and selling pre-owned laptops with Firebase integration, image uploads, and Gemini AI support.",
    techStack: ["TypeScript", "React", "Firebase", "Express", "Gemini API"],
    liveUrl: "https://relap-9fzt.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/relap",
    screenshot: "/projects/relap.png",
    highlights: ["Firebase-backed listings", "AI-assisted marketplace"],
  },
  {
    id: "amazon-clone",
    title: "Amazon.in Clone",
    category: "E-Commerce",
    shortTag: "E-Commerce Web App",
    description:
      "Responsive online shopping e-commerce web application clone replicating core storefront browsing, product grids, and cart interactions.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://amazon-five-ashen.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/amazon-in-clone",
    screenshot: "/projects/amazon.png",
    highlights: ["Interactive cart & product UI", "Vanilla JS storefront"],
  },
  {
    id: "blinkit-clone",
    title: "Blinkit Quick-Commerce Clone",
    category: "E-Commerce",
    shortTag: "Quick-Commerce UI",
    description:
      "Interactive quick-commerce web application clone inspired by Blinkit, featuring instant-delivery category browsing and cart flows.",
    techStack: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://blinkit-clone-wine.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/blinkit-clone",
    screenshot: "/projects/blinkit.png",
    highlights: ["Category-driven storefront", "Interactive cart state"],
  },
  {
    id: "firpro",
    title: "Firpro",
    category: "Web Apps",
    shortTag: "Interactive Web Experience",
    description:
      "Published modern web application showcasing rapid product prototyping, clean visual hierarchy, and responsive design.",
    techStack: ["React", "Tailwind CSS", "Modern Web"],
    liveUrl: "https://firpro.lovable.app/",
    screenshot: "/projects/firpro.png",
    highlights: ["Live production deployment", "Responsive modern UI"],
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: "2024 — Present (2nd Year)",
    type: "Education",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    organization: "JB Knowledge Park, Faridabad, Haryana",
    description:
      "Pursuing undergraduate engineering in AIML while building practical AI-assisted applications, full-stack web products, and Python/data science foundations.",
  },
  {
    period: "Jan 2026",
    type: "Certification",
    title: "7 Days — Introduction to AI & ML (Beginner)",
    organization: "Ladder1",
    description:
      "Completed foundational training covering core Artificial Intelligence and Machine Learning concepts.",
  },
  {
    period: "Dec 2025",
    type: "Certification",
    title: "Gemini for Google Workspace & Prompt Engineering with GitHub Copilot",
    organization: "Simplilearn SkillUp",
    description:
      "Earned dual certifications in Gemini for Google Workspace and Prompt Engineering with GitHub Copilot, alongside Python Basic To Advance.",
    credentialCode: "Codes: 9636907 & 9636762",
  },
  {
    period: "Oct 2025",
    type: "Certification",
    title: "Introduction to Generative AI",
    organization: "Simplilearn SkillUp",
    description:
      "Studied Generative AI fundamentals and began integrating Google Gemini APIs into real-world web assistants like Gravity AI, Olivia AI, and English Buddy AI.",
    credentialCode: "Code: 9235691",
  },
  {
    period: "2025 — 2026",
    type: "Milestone",
    title: "Full-Stack & AI Product Builder",
    organization: "Independent Projects (9+ Live Deployments)",
    description:
      "Designed, built, and deployed AI assistants (Gravity AI, Olivia AI, English Buddy AI, LifePilot AI) and interactive e-commerce platforms (Scoop, Relap, Amazon & Blinkit clones).",
  },
  {
    period: "Completed",
    type: "Education",
    title: "Senior Secondary Education",
    organization: "VM Sr. Sec. School",
    description:
      "Completed senior secondary schooling, building the analytical and mathematical foundation for AI & Machine Learning.",
  },
];
