export const skillCategories = [
  "All Skills",
  "Frontend",
  "Backend",
  "Database",
  "AI / ML",
  "Tools",
] as const;

export type SkillCategory =
  (typeof skillCategories)[number];

export interface Skill {
  name: string;
  icon: string;
  category: Exclude<SkillCategory, "All Skills">;
  color: string;
  status: "Hands-on" | "Learning";
}

export const skills: Skill[] = [
  // FRONTEND

  {
    name: "HTML5",
    icon: "html",
    category: "Frontend",
    color: "#E34F26",
    status: "Hands-on",
  },
  {
    name: "CSS3",
    icon: "css",
    category: "Frontend",
    color: "#1572B6",
    status: "Hands-on",
  },
  {
    name: "JavaScript",
    icon: "javascript",
    category: "Frontend",
    color: "#F7DF1E",
    status: "Hands-on",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    category: "Frontend",
    color: "#3178C6",
    status: "Hands-on",
  },
  {
    name: "React.js",
    icon: "react",
    category: "Frontend",
    color: "#61DAFB",
    status: "Hands-on",
  },
  {
    name: "Next.js",
    icon: "nextjs",
    category: "Frontend",
    color: "#FFFFFF",
    status: "Hands-on",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwind",
    category: "Frontend",
    color: "#38BDF8",
    status: "Hands-on",
  },
  {
    name: "Bootstrap",
    icon: "bootstrap",
    category: "Frontend",
    color: "#7952B3",
    status: "Hands-on",
  },
  {
    name: "Redux Toolkit",
    icon: "redux",
    category: "Frontend",
    color: "#A78BFA",
    status: "Hands-on",
  },
  {
    name: "Material UI",
    icon: "mui",
    category: "Frontend",
    color: "#007FFF",
    status: "Hands-on",
  },
  {
    name: "Motion",
    icon: "motion",
    category: "Frontend",
    color: "#E879F9",
    status: "Hands-on",
  },

  // BACKEND

  {
    name: "Node.js",
    icon: "nodejs",
    category: "Backend",
    color: "#83CD29",
    status: "Hands-on",
  },
  {
    name: "Express.js",
    icon: "express",
    category: "Backend",
    color: "#FFFFFF",
    status: "Hands-on",
  },
  {
    name: "PHP",
    icon: "php",
    category: "Backend",
    color: "#A5B4FC",
    status: "Hands-on",
  },
  {
    name: "Laravel",
    icon: "laravel",
    category: "Backend",
    color: "#FF2D20",
    status: "Hands-on",
  },
  {
    name: "REST API",
    icon: "api",
    category: "Backend",
    color: "#22D3EE",
    status: "Hands-on",
  },

  // DATABASE

  {
    name: "MySQL",
    icon: "mysql",
    category: "Database",
    color: "#38BDF8",
    status: "Hands-on",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    category: "Database",
    color: "#47A248",
    status: "Hands-on",
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    category: "Database",
    color: "#60A5FA",
    status: "Learning",
  },

  // AI / ML

  {
    name: "Python",
    icon: "python",
    category: "AI / ML",
    color: "#FACC15",
    status: "Learning",
  },
  {
    name: "NumPy",
    icon: "numpy",
    category: "AI / ML",
    color: "#60A5FA",
    status: "Learning",
  },
  {
    name: "Pandas",
    icon: "pandas",
    category: "AI / ML",
    color: "#A78BFA",
    status: "Learning",
  },
  {
    name: "Machine Learning",
    icon: "ml",
    category: "AI / ML",
    color: "#F472B6",
    status: "Learning",
  },
  {
    name: "Generative AI",
    icon: "ai",
    category: "AI / ML",
    color: "#22D3EE",
    status: "Learning",
  },

  // DEVELOPMENT TOOLS

  {
    name: "Git",
    icon: "git",
    category: "Tools",
    color: "#F05032",
    status: "Hands-on",
  },
  {
    name: "GitHub",
    icon: "github",
    category: "Tools",
    color: "#FFFFFF",
    status: "Hands-on",
  },
  {
    name: "Postman",
    icon: "postman",
    category: "Tools",
    color: "#FF6C37",
    status: "Hands-on",
  },
  {
    name: "VS Code",
    icon: "vscode",
    category: "Tools",
    color: "#007ACC",
    status: "Hands-on",
  },
  {
    name: "Three.js",
    icon: "threejs",
    category: "Tools",
    color: "#FFFFFF",
    status: "Learning",
  },
  {
    name: "GSAP",
    icon: "gsap",
    category: "Tools",
    color: "#88CE02",
    status: "Learning",
  },
];