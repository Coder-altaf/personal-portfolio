export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  university: string;
  location: string;
  startYear: string;
  endYear: string;
  grade: string;
  description: string;
  subjects: string[];
  icon: "graduation" | "book" | "school";
  color: string;
}

export const education: EducationItem[] = [
  {
    id: 1,
    degree: "B.Sc. Information Technology",
    institution: "Doranda College",
    university: "Ranchi University",
    location: "Ranchi, Jharkhand, India",
    startYear: "",
    endYear: "2026",
    grade: "",
    description:
      "Academic foundation in information technology, software development, programming, database management and modern computing technologies.",

    subjects: [
      "Programming",
      "Database Management",
      "Computer Networking",
      "Web Development",
      "Operating Systems",
      "Software Engineering",
      "Cloud Computing",
      "Computer Graphics",
    ],

    icon: "graduation",
    color: "#8b5cf6",
  },

  {
    id: 2,
    degree: "Higher Secondary Education (12th)",
    institution: "",
    university: "",
    location: "",
    startYear: "",
    endYear: "",
    grade: "",
    description:
      "Completed higher secondary education and developed a foundation for further academic studies.",

    subjects: [],
    icon: "book",
    color: "#22d3ee",
  },

  {
    id: 3,
    degree: "Secondary Education (10th)",
    institution: "",
    university: "",
    location: "",
    startYear: "",
    endYear: "2018",
    grade: "",
    description:
      "Completed secondary education and developed essential academic knowledge and problem-solving skills.",

    subjects: [],
    icon: "school",
    color: "#3b82f6",
  },
];