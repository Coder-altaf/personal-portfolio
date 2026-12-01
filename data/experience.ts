export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,

    role: "Full Stack Developer Intern",

    company: "Alibros Infotech Pvt. Ltd.",

    employmentType: "Internship",

    location: "Ranchi, Jharkhand, India",

    startDate: "August 2026",

    endDate: "Present",

    current: true,

    description:
      "Working on modern web applications using frontend and backend technologies, with a focus on responsive design, reusable components, API integration and user experience.",

    responsibilities: [
      "Developing responsive web applications using React.js, Next.js and TypeScript.",

      "Building e-commerce applications with product management, shopping cart, wishlist and authentication features.",

      "Integrating Laravel REST APIs with Next.js frontend applications.",

      "Working with MySQL databases and Laravel Sanctum authentication.",

      "Developing course management platforms and administrative dashboards.",

      "Creating reusable UI components using Tailwind CSS and modern JavaScript.",

      "Debugging application issues and improving functionality and user experience.",
    ],

    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Laravel",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "REST API",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
];