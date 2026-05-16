// components/lib/SkillsData.ts

export type SkillCategory = {
  title: string;
  items: string;
};

export const mySkills: SkillCategory[] =[
  { title: "Languages",  items: "TypeScript  Lua\nPython  JavaScript" },
  { title: "Databases",  items: "SQLite  PostgreSQL\nMongo" },
  { title: "Tools",      items: "VSCode  Neovim  Linux\nFigma  XFCE  Arch\nGit  Font Awesome" },
  { title: "Other",      items: "HTML  CSS  EJS  SCSS\nREST  Jinja" },
  { title: "Frameworks", items: "React  Vue\nDisnake  Discord.js\nFlask  Express.js" }
];