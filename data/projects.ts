export const projectCategories = [
  "All",
  "Full Stack",
  "Frontend",
  "Python",
] as const;

export type ProjectCategory =
  (typeof projectCategories)[number];

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: Exclude<ProjectCategory, "All">;
  image: string;
  technologies: string[];
  features: string[];
  github: string;
  liveUrl: string;
  featured: boolean;
  color: string;
}

export const projects: Project[] = [
  // 1. RAZA PHARMACY

  {
    id: 1,
    title: "Raza Pharmacy",
    subtitle: "Online Pharmacy Platform",

    description:
      "A modern responsive online pharmacy website with healthcare products, shopping cart, wishlist and checkout functionality.",

    longDescription:
      "A healthcare e-commerce frontend application featuring product browsing, customer account management, prescription upload interfaces and checkout flows using browser-based demo storage.",

    category: "Frontend",

    image: "/images/projects/raza-pharmacy.webp",

    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "LocalStorage",
    ],

    features: [
      "Responsive pharmacy storefront",
      "Product search and filtering",
      "Shopping cart and wishlist",
      "Login and registration demo",
      "Customer account management",
      "Address management",
      "Checkout and order management demo",
      "Prescription upload interface",
      "Admin dashboard interface",
    ],

    github: "https://github.com/Coder-altaf/RazaPharmacy",

    liveUrl: "https://razapharmacy.netlify.app/",

    featured: true,

    color: "#10b981",
  },

  // 2. ATTENDANCE MANAGEMENT SYSTEM

  {
    id: 2,
    title: "Attendance Management System",
    subtitle: "HR & Employee Management",

    description:
      "An employee management dashboard with attendance, departments, shifts, leave management and analytics.",

    longDescription:
      "An HR management frontend application designed to simplify employee records, attendance tracking, shift scheduling and leave management through a centralized administrative dashboard.",

    category: "Frontend",

    image: "/images/projects/attendance.webp",

    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "LocalStorage",
    ],

    features: [
      "Employee management",
      "Department management",
      "Designation management",
      "Attendance dashboard",
      "Shift management",
      "Leave requests and approvals",
      "Holiday calendar",
      "Analytics and reporting interface",
      "Responsive admin dashboard",
    ],

    github: "",

    liveUrl: "https://office-attendance-frontend-one.vercel.app/",

    featured: true,

    color: "#8b5cf6",
  },

  // 3. E-COMMERCE WEBSITE

  {
    id: 3,
    title: "E-Commerce Website",
    subtitle: "Full Stack Shopping Platform",

    description:
      "A full-stack shopping application with product management, authentication, cart, wishlist and REST API integration.",

    longDescription:
      "A full-stack e-commerce application built using Next.js for the frontend, Laravel for the backend, MySQL for database management and Laravel Sanctum for authentication.",

    category: "Full Stack",

    image: "/images/projects/ecommerce.webp",

    technologies: [
      "Next.js",
      "Laravel",
      "PHP",
      "MySQL",
      "Axios",
      "Zustand",
      "Tailwind CSS",
    ],

    features: [
      "User authentication",
      "Product catalog",
      "Category and subcategory management",
      "Shopping cart",
      "Wishlist management",
      "Customer address management",
      "REST API integration",
      "Admin product management",
      "Laravel Sanctum authentication",
    ],

    github: "",

    liveUrl: "",

    featured: true,

    color: "#f59e0b",
  },

  // 4. PAID COURSE PLATFORM

  {
    id: 4,
    title: "Paid Course Platform",
    subtitle: "Online Learning Management",

    description:
      "An online education platform with course management, student management and administrative dashboards.",

    longDescription:
      "A learning management application designed to organize courses, students, teachers, schedules and administrative operations using modern full-stack technologies.",

    category: "Full Stack",

    image: "/images/projects/paid-courses.webp",

    technologies: [
      "Next.js",
      "Laravel",
      "MySQL",
      "Tailwind CSS",
      "REST API",
    ],

    features: [
      "Course management",
      "Student management",
      "Teacher management",
      "Class scheduling",
      "Notifications interface",
      "Administrative dashboard",
      "Responsive user interface",
    ],

    github: "",

    liveUrl: "",

    featured: false,

    color: "#3b82f6",
  },

  // 5. REHABILITATION CENTER WEBSITE

  {
    id: 5,
    title: "Rehabilitation Center Website",
    subtitle: "Healthcare Service Website",

    description:
      "A responsive rehabilitation center website showcasing treatment services, facilities and contact information.",

    longDescription:
      "A healthcare service website designed to present rehabilitation programs, treatment information, facilities and contact details through a modern responsive interface.",

    category: "Frontend",

    image: "/images/projects/rehabilitation.webp",

    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "JavaScript",
    ],

    features: [
      "Responsive landing page",
      "Animated hero slider",
      "Treatment information",
      "Healthcare service pages",
      "Facilities showcase",
      "Success stories section",
      "Contact interface",
    ],

    github: "",

    liveUrl: "https://nasha-mukhti.vercel.app/",

    featured: false,

    color: "#06b6d4",
  },

  // 6. FACE RECOGNITION ATTENDANCE

  {
    id: 6,
    title: "Face Recognition Attendance",
    subtitle: "Computer Vision Project",

    description:
      "A Python-based attendance system using facial recognition and computer vision technologies.",

    longDescription:
      "A computer vision project that uses facial recognition techniques to identify registered individuals through a camera and support automated attendance recording.",

    category: "Python",

    image: "/images/projects/face-recognition.webp",

    technologies: [
      "Python",
      "OpenCV",
      "Face Recognition",
      "NumPy",
    ],

    features: [
      "Camera-based face detection",
      "Registered face recognition",
      "Face encoding",
      "Real-time image processing",
      "Attendance recording",
    ],

    github: "",

    liveUrl: "",

    featured: false,

    color: "#ec4899",
  },
  // 7. TIC TAC TOE GAME

{
  id: 7,

  title: "Tic Tac Toe Game",

  subtitle: "Interactive Browser-Based Game",

  description:
    "A classic Tic Tac Toe game built using HTML, CSS and JavaScript with an interactive gaming interface.",

  longDescription:
    "A browser-based Tic Tac Toe game developed using HTML for structure, CSS for styling and JavaScript for game logic and interactive gameplay.",

  category: "Frontend",

  image: "/images/projects/tic-tac-toe.webp",

  technologies: [
    "HTML5",
    "CSS3",
    "JavaScript",
  ],

  features: [
    "Classic 3x3 gaming board",
    "Interactive X and O gameplay",
    "JavaScript-based game logic",
    "Browser-based gaming experience",
    "CSS-based user interface",
  ],

  github: "",

  liveUrl: "https://cute-bombolone-8445cf.netlify.app/",

  featured: false,

  color: "#a855f7",
},
];