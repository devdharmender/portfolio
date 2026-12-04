// All site content lives here. Edit this file to update the portfolio.
import {
  FaApple, FaAws, FaBootstrap, FaBriefcase, FaCode, FaCss3Alt, FaDocker, FaEnvelope, FaGitAlt,
  FaGithub, FaGitlab, FaGraduationCap, FaHome, FaHtml5, FaJava, FaLaptopCode, FaLaravel,
  FaLinkedinIn, FaLinux, FaNpm, FaPhp,
} from "react-icons/fa";
import {
  SiC, SiCodeigniter, SiComposer, SiCplusplus, SiJavascript, SiJquery, SiMysql,
  SiPostman, SiSocketdotio, SiTailwindcss, SiVercel, SiVite,
} from "react-icons/si";
import {
  TbApi, TbBinaryTree, TbBook, TbBrandVscode, TbCalendarEvent, TbDatabase, TbDeviceDesktop,
  TbLock, TbMail, TbRefresh, TbServer, TbShieldCheck, TbStack2, TbTool,
} from "react-icons/tb";

import rkskShot from "@/assets/images/projects/rksk.jpg";
import tapRiseShot from "@/assets/images/projects/tap-rise.jpg";
import lappyShot from "@/assets/images/projects/lappymaker.jpg";
import crmShot from "@/assets/images/projects/diagnosis-crm.jpg";

export const profile = {
  name: "Dharmender Kumar",
  initials: "DK",
  role: "Software Developer",
  company: "AKC WebTech Pvt. Ltd.",
  location: "Pitampura, Delhi 110034",
  email: "dharmender.kumar89830@gmail.com",
  github: "https://github.com/devdharmender",
  linkedin: "https://linkedin.com/in/developerdharmender",
  careerStart: new Date(2023, 9, 1), // October 2023
};

export const yearsOfExperience = Math.floor(
  (Date.now() - profile.careerStart.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
);

export const socials = [
  { label: "GitHub", href: profile.github, icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, icon: TbMail },
];

export const navLinks = [
  { label: "Home", path: "/", icon: FaHome },
  { label: "Skills", path: "/skills", icon: FaCode },
  { label: "Experience", path: "/experience", icon: FaBriefcase },
  { label: "Education", path: "/education", icon: FaGraduationCap },
  { label: "Projects", path: "/projects", icon: FaLaptopCode },
  { label: "Contact", path: "/contact", icon: FaEnvelope },
];

export const projects = [
  {
    title: "Hurema",
    category: "HR & payroll",
    company: "AKC WebTech Pvt. Ltd.",
    description:
      "An HR and payroll management system built with Laravel, covering payroll processing, attendance and leave.",
    highlights: [
      "Payroll runs processed through background workers",
      "Payslip and report exports",
      "Attendance and leave management",
    ],
    tags: ["Laravel", "Queued Jobs", "WebSockets"],
  },
  {
    title: "RetaSpect",
    category: "Retail management",
    company: "AKC WebTech Pvt. Ltd.",
    description: "A secure pan-India retail system for managing retail operations.",
    highlights: ["Multi-level authenticated access", "Built for retail management across India"],
    tags: ["Authentication", "Access control", "Retail"],
  },
  {
    title: "Rashtriya Kishor Swasthya Karyakram (RKSK)",
    category: "Public health",
    image: rkskShot,
    description:
      "Digital modules to monitor adolescent health (ages 10–19), covering nutrition, mental health and reproductive awareness.",
    highlights: [
      "APIs for data exchange between health centres and schools",
      "Reporting accuracy improved by 15%",
      "Role-based access for secure data management",
    ],
    tags: ["REST APIs", "Role-based access", "Reporting"],
    url: "https://rksk.in/",
  },
  {
    title: "Tech Acceleration Platform for Rural Innovation (TAP-RISE)",
    category: "Rural innovation",
    image: tapRiseShot,
    description:
      "A platform connecting rural innovators, mentors and agencies to accelerate sustainable rural development.",
    highlights: [
      "Innovation tracking and analytics",
      "API-based collaboration between stakeholders",
      "Supports 100+ grassroots enterprises",
    ],
    tags: ["REST APIs", "Analytics", "Mentorship"],
    url: "https://tap-rise.in/",
  },
  {
    title: "Lappy Maker Mac Experts",
    category: "Service platform",
    image: lappyShot,
    description:
      "A web platform where customers view service requirements, submit requests and contact support directly.",
    highlights: [
      "Daily page creation and application tracking",
      "Customer relationship management features",
      "Optimised back end for secure customer data",
    ],
    tags: ["CRM", "Service requests", "Performance"],
    url: "https://www.lappymaker.com/",
  },
  {
    title: "Diagnosis CRM (Lappy Maker)",
    category: "Internal CRM",
    image: crmShot,
    description:
      "Customer support and laptop service management, from device submission through to billing.",
    highlights: [
      "Query handling and status tracking",
      "Automated email notifications",
      "Customer portal and billing management",
    ],
    tags: ["MySQL", "Email automation", "Billing"],
    url: "https://www.lappymaker.co/diagonis/",
  },
];

export const stats = [
  { value: `${yearsOfExperience}+`, label: "Years of experience" },
  { value: String(projects.length), label: "Featured projects" },
  { value: "100+", label: "Grassroots enterprises supported" },
  { value: "15%", label: "Better reporting accuracy on RKSK" },
];

export const services = [
  {
    icon: TbApi,
    title: "API development",
    text: "REST APIs with validation and authentication that move data reliably between systems.",
  },
  {
    icon: TbDatabase,
    title: "Database design",
    text: "Well-structured MySQL schemas and efficient queries that keep applications fast.",
  },
  {
    icon: TbStack2,
    title: "Web applications",
    text: "CRMs, portals and dashboards built end to end with Laravel and CodeIgniter.",
  },
];

// `color` is the brand colour used on the tiles and the rotating globe.
export const skillGroups = [
  {
    title: "Frontend",
    summary: "Responsive, user-friendly interfaces.",
    icon: TbDeviceDesktop,
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#2f8fe0" },
      { name: "JavaScript", icon: SiJavascript, color: "#f0db4f" },
      { name: "jQuery", icon: SiJquery, color: "#2b95d6" },
      { name: "AJAX", icon: TbRefresh, color: "#38bdf8" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Bootstrap", icon: FaBootstrap, color: "#9461fb" },
    ],
  },
  {
    title: "Backend",
    summary: "Where I spend most of my time.",
    icon: TbServer,
    skills: [
      { name: "PHP", icon: FaPhp, color: "#8892bf" },
      { name: "Laravel 12", icon: FaLaravel, color: "#ff2d20" },
      { name: "CodeIgniter", icon: SiCodeigniter, color: "#ee4623" },
      { name: "REST APIs", icon: TbApi, color: "#34d399" },
      { name: "API Authentication", icon: TbLock, color: "#fbbf24" },
      { name: "API Validation", icon: TbShieldCheck, color: "#34d399" },
      { name: "Events", icon: TbCalendarEvent, color: "#f472b6" },
      { name: "Queued Jobs", icon: TbRefresh, color: "#a78bfa" },
      { name: "Laravel Mail", icon: TbMail, color: "#fb7185" },
    ],
  },
  {
    title: "Database",
    summary: "Relational modelling and query tuning.",
    icon: TbDatabase,
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4ea3c9" },
      { name: "SQL", icon: TbDatabase, color: "#f59e0b" },
    ],
  },
  {
    title: "Tools & workflow",
    summary: "Version control, testing and delivery.",
    icon: TbTool,
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#f05032" },
      { name: "GitHub", icon: FaGithub, color: "#e5e7eb" },
      { name: "GitLab", icon: FaGitlab, color: "#fc6d26" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
      { name: "Composer", icon: SiComposer, color: "#c8a27a" },
      { name: "NPM", icon: FaNpm, color: "#e0484a" },
      { name: "Vite", icon: SiVite, color: "#8b8dff" },
      { name: "Vercel", icon: SiVercel, color: "#e5e7eb" },
      { name: "VS Code", icon: TbBrandVscode, color: "#2f9ce8" },
      { name: "macOS", icon: FaApple, color: "#e5e7eb" },
    ],
  },
  {
    title: "Currently learning",
    summary: "What I am building my skills in right now.",
    icon: TbBook,
    wide: true,
    skills: [
      { name: "Docker", icon: FaDocker, color: "#2496ed" },
      { name: "Java", icon: FaJava, color: "#f89820" },
      { name: "C++", icon: SiCplusplus, color: "#659ad2" },
      { name: "DSA", icon: TbBinaryTree, color: "#34d399" },
      { name: "Linux", icon: FaLinux, color: "#fcc624" },
      { name: "AWS", icon: FaAws, color: "#ff9900" },
      { name: "C", icon: SiC, color: "#a8b9cc" },
      { name: "WebSockets", icon: SiSocketdotio, color: "#e5e7eb" },
    ],
  },
];

export const experiences = [
  {
    role: "Software Developer",
    company: "AKC WebTech Pvt. Ltd.",
    period: "Aug 2025 – Present",
    current: true,
    points: [
      "Contributing to Hurema, an HR and payroll management system built with Laravel.",
      "Contributing to RetaSpect, a secure pan-India retail system with multi-level authenticated access.",
    ],
    tags: ["Hurema", "RetaSpect", "Laravel"],
  },
  {
    role: "Full Stack Developer",
    company: "Lappy Maker",
    period: "Apr 2024 – Aug 2025",
    points: [
      "Developed and optimised Laravel applications with efficient relational databases.",
      "Improved server-side performance, reducing API response times by 15%.",
      "Built front-end modules and back-end features for user-friendly interfaces.",
    ],
    tags: ["Laravel", "MySQL", "APIs"],
  },
  {
    role: "Junior Software Developer",
    company: "Digitalki",
    period: "Oct 2023 – Mar 2024",
    points: [
      "Built the relational database for an auto-repair system linking repair orders and parts inventory.",
      "Improved performance with efficient queries, caching and API endpoints.",
      "Collaborated with the team through Git.",
    ],
    tags: ["CodeIgniter", "SQL", "Caching", "Git"],
  },
];

export const education = [
  {
    title: "Master’s Degree",
    school: "Lovely Professional University (LPU)",
    period: "Pursuing",
    achievements: [],
  },
  {
    title: "Bachelor’s Degree",
    school: "Indira Gandhi National Open University (IGNOU)",
    achievements: [],
  },
  {
    title: "Java Upskilling",
    school: "GeeksforGeeks",
    period: "2025 – Present",
    achievements: ["In progress"],
  },
  {
    title: "Web Development",
    school: "Indian Institute of Computer Science (IICS)",
    period: "2021 – 2023",
    achievements: ["Score: Excellent", "3rd rank in web development competition"],
  },
  {
    title: "Bachelor’s Degree",
    school: "University of Delhi",
    period: "2020 – 2023",
    achievements: ["GPA: 7.4"],
  },
  {
    title: "Secondary School Certificate (SSC)",
    school: "Govt. Boys Senior Secondary School, Shakurpur",
    period: "2018 – 2020",
    achievements: ["Percentage: 84%", "Certificate for 2nd position in Class 11"],
  },
];
