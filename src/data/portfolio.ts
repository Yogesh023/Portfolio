export const personalInfo = {
  name: "SRIYOGESH B",
  title: "Java Spring Boot Developer",
  subtitle: [
    "Backend Developer",
    "Spring Boot Expert",
    "API Architect",
    "Cloud Enthusiast",
  ],
  bio: "Building robust backend solutions with a focus on scalability and performance",
  about: [
    "I am a highly skilled Java Spring Boot Developer with a year of experience focusing on building and maintaining scalable web applications. Currently I contribute to HEPL, a prominent group company under Cavinkare, by developing high-quality backend solutions using Spring Boot framework.",
    "I am eager to leverage my technical skills, problem-solving abilities in software development to enhance a dynamic team and drive innovative solutions.",
  ],
  location: "Panruti, Cuddalore DT, Tamil Nadu, India",
  email: "yogeshbaskaran23@gmail.com",
  phone: "+91 7904003833",
  education: "BE, University College of Engineering, Panruti (CGPA – 7.28)",
  resumeUrl: "#",
  social: {
    linkedin: "www.linkedin.com/in/sriyogesh-b-77b28b226",
    github: "https://github.com/Yogesh023",
    twitter: "https://twitter.com/",
  },
};

export const skills = [
  {
    category: "Programming Languages",
    items: [{ name: "Java", level: 90, icon: "java" }],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "Spring Boot", level: 85, icon: "spring" },
      { name: "Bootstrap", level: 80, icon: "bootstrap" },
    ],
  },
  {
    category: "Development Tools",
    items: [
      { name: "HTML", level: 85, icon: "html" },
      { name: "CSS", level: 80, icon: "css" },
      { name: "Git", level: 85, icon: "git" },
    ],
  },
  {
    category: "Database Management",
    items: [
      { name: "MongoDB", level: 80, icon: "mongodb" },
      { name: "MySQL", level: 85, icon: "mysql" },
    ],
  },
  {
    category: "Cloud Services",
    items: [{ name: "AWS", level: 75, icon: "aws" }],
  },
];

export const experience = [
  {
    role: "Developer",
    company: "Hema's Enterprises Private Limited",
    period: "June 2024 - Present",
    description: [
      "Built intelligent approval workflows with fallback logic for HRMS modules.",
      "Designed and enforced an automated attendance processing module incorporated with MongoDB, handling shift mapping, weekend policy, and multi-employee support.",
      "Integrated cron jobs and AI-driven logic to streamline procurement processes such as GRN and order validations.",
      "Developed dynamic Excel export/import functionalities with dropdowns populated from database collections, enhancing user data entry and accuracy.",
    ],
  },
];

export const projects = [
  {
    title: "Life Admin Assistant",
    description:
      "A full-stack AI-powered web app that lets users upload any document, extracts its text automatically, then applies 11 different AI operations on it — all through a clean browser UI.",
    tags: ["React", "TypeScript", "Vite", "FastAPI", "Python", "OpenAI GPT", "MongoDB", "Google Vision OCR"],
    highlights: [
      "Document Ingestion: Accepts PNG, JPEG, WebP, PDF (Google Vision OCR) and Excel, Word, CSV, TXT (direct parsing) — saves filename, content, and timestamp to MongoDB.",
      "11 AI Actions via OpenAI gpt-4o-mini: Summarize, Simplify, Translate (12 languages), Key Info Extract, To-Do List, Tone Analysis, Draft Reply, Explain Jargon, Detect Language, Q&A, and Custom Prompt.",
      "Decoupled upload/process architecture — text extracted once, AI actions run independently without re-uploading.",
      "Async throughout: FastAPI + motor (async MongoDB) + AsyncOpenAI for non-blocking performance.",
      "Mock fallbacks for all 11 actions — works fully without API keys; drag-and-drop UI with animated loading, copy-to-clipboard, and collapsible text panel.",
    ],
    category: "fullstack",
    link: "#",
    github: "#",
  },
  {
    title: "SOP-PO-TOOL",
    description:
      "Purchase order ticket creation system with dynamic approval workflows.",
    tags: ["Spring Boot", "MongoDB", "WebSocket"],
    highlights: [
      "Designed dynamic approval/rejection workflows with fallback logic.",
      "Ensured accurate stage tracking by displaying tickets in 'Completed' only after valid approvals.",
      "Integrated WebSocket-based real-time notifications for new ticket arrivals.",
      "Implemented role-based access control for secure and personalized workflows.",
    ],
    category: "backend",
    link: "#",
    github: "#",
  },
  {
    title: "Moon Bakes",
    description:
      "Bakery Operations Management System for end-to-end bakery operations.",
    tags: ["Java", "Spring Boot", "MySQL"],
    highlights: [
      "Built an end-to-end solution to manage bakery operations.",
      "Developed recipe-based inventory tracking to calculate raw material consumption per product batch.",
      "Implemented workflow modules for Purchase, QC Team validation, and Delivery dispatch.",
      "Enabled order lifecycle management from creation to delivery.",
    ],
    category: "fullstack",
    link: "#",
    github: "#",
  },
  {
    title: "Meeting Agenda",
    description:
      "Client Collaboration & Meeting Management Platform with real-time features.",
    tags: ["Spring Boot", "AWS S3", "WebSocket"],
    highlights: [
      "Developed a platform to schedule and manage meetings between clients and members with role-based access.",
      "Enabled real-time chat among meeting participants for seamless communication.",
      "Implemented features to upload, process, and convert meeting documents into agenda files.",
      "Integrated AWS S3 for secure storage and retrieval of meeting documents.",
    ],
    category: "cloud",
    link: "#",
    github: "#",
  },
  {
    title: "Digital Agreements Platform",
    description:
      "A Spring Boot + MongoDB application that digitizes corporate compliance and agreement management for a multi-entity organization.",
    tags: ["Java", "Spring Boot", "MongoDB", "Thymeleaf", "iText", "JWT", "JavaMail", "Swagger"],
    highlights: [
      "Director Compliance: Manages MBP-1 & DIR-8 forms per director with PDF generation via Thymeleaf + iText and digital signature support.",
      "Agreements Management: Handles lease/rental & saloon-type agreements (COCO, COFO, FOFO) with lifecycle tracking and scheduled expiry reminders.",
      "Sanchu License Tracking: Multi-level hierarchy (Business → Category → Sub-category → Location → License) with expiry alerts.",
      "Company Structure (Blue Book): Captures MOA/AOA, capital structure, equity shareholding, ROC forms, minutes, resolutions, and statutory registers.",
      "JWT-based auth with role/menu-level access control, PDF merging, email notifications, and scheduled compliance reminder jobs.",
    ],
    category: "backend",
    link: "#",
    github: "#",
  },
  {
    title: "BUDGIE",
    description:
      "Complete HRMS Organization Portal with comprehensive HR functions.",
    tags: ["Java", "Spring Boot", "MongoDB", "Microsoft SSO"],
    highlights: [
      "Improved a comprehensive HRMS portal to manage core HR functions.",
      "Implemented Leave, Attendance, Payroll, and Onboarding modules.",
      "Integrated Microsoft login (SSO) for secure and seamless authentication.",
      "Streamlined the new hire process with document uploads and workflow tracking.",
    ],
    category: "backend",
    link: "#",
    github: "#",
  },
];

export const achievements = [
  {
    title: "Project Delivery",
    description: "Successfully delivered multiple high-quality projects.",
    icon: "trophy",
  },
  {
    title: "Team Efficiency",
    description:
      "Improved team efficiency by implementing best practices and performance testing protocols.",
    icon: "chart",
  },
  {
    title: "Issue Resolution",
    description:
      "Fixed critical issues under tight deadlines, ensuring timely project delivery.",
    icon: "bug",
  },
  {
    title: "Code Quality",
    description:
      "Conducted performance testing using SonarLint to maintain high code quality.",
    icon: "code",
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
