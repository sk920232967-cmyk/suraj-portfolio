export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Agents" | "Web Apps" | "Utilities";
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshot?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface JourneyItem {
  period: string;
  type: "Education" | "Certification";
  title: string;
  organization: string;
  detail: string;
}

export const PROFILE = {
  name: "Suraj Kumar",
  role: "B.Tech AIML Student & Developer",
  location: "Faridabad, Haryana, India",
  college: "JB Knowledge Park, Faridabad",
  year: "2nd Year B.Tech (AI & ML)",
  email: "sk920232967@gmail.com",
  linkedin: "https://www.linkedin.com/in/suraj-kumar-978167368",
  github: "https://github.com/sk920232967-cmyk",
  resumePath: "/Suraj-Kumar-Resume.pdf",
  portraitPath: "/images/suraj-portrait.jpg",
  bio: "I'm a 2nd-year B.Tech AI & Machine Learning student at JB Knowledge Park, Faridabad. I spend most of my time building practical AI assistants, full-stack web apps, and Python utilities.",
  aboutExtended:
    "My focus is on shipping working software—connecting LLM APIs like Google Gemini to clean React and Express interfaces, and writing Python scripts that automate repetitive tasks. Outside coursework in C, C++, SQL, NumPy, and Pandas, I build and deploy personal web projects to learn how real applications behave in production.",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C", "C++", "SQL"],
  },
  {
    title: "Web / Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Node.js", "Express"],
  },
  {
    title: "AI & Data",
    items: ["Google Gemini API", "NumPy", "Pandas", "Prompt Engineering"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Firebase", "Figma", "Claude Code", "GitHub Copilot"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gravity-ai",
    title: "Gravity AI",
    category: "AI & Agents",
    description:
      "AI assistant web app powered by the Google Gemini API with an Express backend, rate limiting, and file upload support.",
    techStack: ["TypeScript", "Google Gemini", "Express", "Electron"],
    liveUrl: "https://gravity-ten-rouge.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/GRAVITY",
    screenshot: "/projects/gravity.png",
  },
  {
    id: "olivia-ai",
    title: "Olivia AI",
    category: "AI & Agents",
    description:
      "Personal AI assistant built for everyday queries and quick task help with a clean, responsive browser interface.",
    techStack: ["HTML", "CSS", "JavaScript", "AI API"],
    liveUrl: "https://olivia-one-weld.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/olivia",
    screenshot: "/projects/olivia.png",
  },
  {
    id: "relap",
    title: "Relap",
    category: "Web Apps",
    description:
      "Used laptop marketplace web app for browsing, listing, and managing pre-owned laptops with Firebase and Express.",
    techStack: ["TypeScript", "React", "Firebase", "Express"],
    liveUrl: "https://relap-9fzt.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/relap",
    screenshot: "/projects/relap.png",
  },
  {
    id: "scoop",
    title: "Scoop",
    category: "Web Apps",
    description:
      "Multi-category clothing e-commerce platform featuring product filtering, category browsing, and responsive storefront layouts.",
    techStack: ["TypeScript", "React", "Tailwind CSS"],
    liveUrl: "https://style-clothes.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/style-clothes",
    screenshot: "/projects/style-clothes.png",
  },
  {
    id: "english-buddy",
    title: "English Buddy",
    category: "AI & Agents",
    description:
      "Spoken English practice web app where learners converse with an AI tutor powered by React, Express, and Gemini.",
    techStack: ["TypeScript", "React", "Express", "Gemini API"],
    liveUrl: "https://english-buddy-ai-mocha.vercel.app/",
    githubUrl: "https://github.com/sk920232967-cmyk/english-buddy-ai",
    screenshot: "/projects/english-buddy.png",
  },
  {
    id: "maha-background-remover",
    title: "Maha Background Remover",
    category: "Utilities",
    description:
      "Python desktop utility for removing backgrounds from images and videos locally without manual masking.",
    techStack: ["Python", "Desktop Utility", "Image & Video Processing"],
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: "2024 — Present",
    type: "Education",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    organization: "JB Knowledge Park, Faridabad",
    detail: "2nd Year undergraduate coursework in programming, data structures, and AI foundations.",
  },
  {
    period: "Jan 2026",
    type: "Certification",
    title: "7 Days — Introduction to AI & ML",
    organization: "Ladder1",
    detail: "Introductory training on core machine learning workflows.",
  },
  {
    period: "Dec 2025",
    type: "Certification",
    title: "Gemini for Google Workspace & Prompt Engineering with GitHub Copilot",
    organization: "Simplilearn SkillUp",
    detail: "Credential codes: 9636907 & 9636762.",
  },
  {
    period: "Oct 2025",
    type: "Certification",
    title: "Introduction to Generative AI",
    organization: "Simplilearn SkillUp",
    detail: "Credential code: 9235691.",
  },
  {
    period: "Completed",
    type: "Education",
    title: "Senior Secondary Education",
    organization: "VM Sr. Sec. School",
    detail: "Completed higher secondary schooling prior to B.Tech AIML.",
  },
];
