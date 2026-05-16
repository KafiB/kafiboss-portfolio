// ============================================================
//  PROJECT DATA — Single Source of Truth
//  Edit here → changes appear on BOTH homepage & works page
//  Future: replace this with an API/backend call
// ============================================================

export type CompleteApp = {
  id: string;
  image: string;
  techStack: string[];
  name: string;
  description: string;
  liveUrl?: string;
  cachedUrl?: string;
  githubUrl?: string;
  featured: boolean;   // true = show on homepage (max 3 shown)
};

export type SmallProject = {
  id: string;
  techStack: string[];
  name: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
};

// ── Complete Apps ────────────────────────────────────────────
// Set featured: true for projects you want on the homepage
// Homepage shows the first 3 featured ones
export const completeApps: CompleteApp[] = [
  {
    id: "chertnodes",
    image: "/home/2nd row/c1.jpg",
    techStack: ["HTML", "SCSS", "Python", "Flask"],
    name: "ChertNodes",
    description: "Minecraft servers hosting",
    liveUrl: "#",
    cachedUrl: "#",
    featured: true,
  },
  {
    id: "kahoot",
    image: "/home/2nd row/c3.png",
    techStack: ["CSS", "Express", "Node.js"],
    name: "Kahoot Answers Viewer",
    description: "Get answers to your kahoot quiz",
    liveUrl: "#",
    featured: true,
  },
  {
    id: "portfolio-v1",
    image: "/home/2nd row/c6.svg",
    techStack: ["Vue", "TS", "Less"],
    name: "Portfolio V1",
    description: "You're using it rn",
    githubUrl: "#",
    featured: false,
  },
  {
    id: "protectx",
    image: "/home/2nd row/c2.png",
    techStack: ["React", "Express", "Discord.js", "Node.js"],
    name: "ProtectX",
    description: "Discord anti-crash bot",
    cachedUrl: "#",
    featured: true,
  },
  {
    id: "kotik-bot",
    image: "/home/2nd row/c4.png",
    techStack: ["HTML", "CSS", "JS"],
    name: "Kotik Bot",
    description: "Multi-functional discord bot",
    liveUrl: "#",
    featured: false,
  },
  {
    id: "portfolio-v2",
    image: "/home/2nd row/c5.png",
    techStack: ["Vue", "TS", "Less"],
    name: "Portfolio V2",
    description: "You're using it rn",
    githubUrl: "#",
    featured: false,
  },
];

// ── Small Projects ───────────────────────────────────────────
export const smallProjects: SmallProject[] = [
  {
    id: "bot-boilerplate",
    techStack: ["Discord.js", "TS", "JS"],
    name: "Bot boilerplate",
    description: "Start creating scalable discord.js bot with typescript in seconds",
    githubUrl: "#",
  },
  {
    id: "my-blog",
    techStack: ["VUE", "CSS", "JS"],
    name: "My blog",
    description: "Front-end of my future blog website written in vue",
    githubUrl: "#",
  },
  {
    id: "chess-pro",
    techStack: ["Figma"],
    name: "Chess pro",
    description: "Figma landing page about service for viewing chess tournaments",
    figmaUrl: "#",
  },
  {
    id: "crash-protect",
    techStack: ["Figma"],
    name: "Crash protect website",
    description: "Figma template for website about anti-raid, anti-crash discord bot",
    figmaUrl: "#",
  },
  {
    id: "css-experiments",
    techStack: ["HTML", "CSS"],
    name: "CSS experiments",
    description: "Collection of my different little projects in css",
    liveUrl: "#",
  },
  {
    id: "nvim-config",
    techStack: ["Lua", "NeoVim"],
    name: "Web Dev nvim config",
    description: "Config for neovim perfect for web developer",
    githubUrl: "#",
  },
  {
    id: "ooku",
    techStack: ["Python", "Quart", "HTML"],
    name: "Ooku",
    description: "Simple link shortener with auth",
    liveUrl: "#",
  },
  {
    id: "school-website",
    techStack: ["Figma"],
    name: "School website",
    description: "Figma template website for my school",
    figmaUrl: "#",
  },
];

// ── Derived helpers (used by components) ─────────────────────

/** Projects shown on homepage — only featured, max 3 */
export const featuredProjects = completeApps
  .filter((p) => p.featured)
  .slice(0, 3);