export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
  color: string;
  type: "Certification" | "Job Simulation" | "Course";
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group – Forage",
    date: "May 2024",

    description:
      "Performed Exploratory Data Analysis (EDA) and AI-driven risk modeling to support financial reporting accuracy.",

    image: "/images/certificates/tata-genai.webp",

    credentialId: "",
    credentialUrl: "",

    skills: [
      "Generative AI",
      "Data Analytics",
      "Exploratory Data Analysis",
      "Risk Modeling",
      "Financial Reporting",
    ],

    color: "#8b5cf6",
    type: "Job Simulation",
  },

  {
    id: 2,
    title: "Cybersecurity Analyst Job Simulation",
    issuer: "Tata Group – Forage",
    date: "June 2024",

    description:
      "Evaluated Identity and Access Management (IAM), asset management practices, and platform security standards.",

    image: "/images/certificates/tata-cybersecurity.webp",

    credentialId: "",
    credentialUrl: "",

    skills: [
      "Cybersecurity",
      "Identity and Access Management",
      "Asset Management",
      "Platform Security",
      "Security Analysis",
    ],

    color: "#22d3ee",
    type: "Job Simulation",
  },
];