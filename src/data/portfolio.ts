import type {
  ContactMethod,
  EducationItem,
  ExperienceItem,
  Highlight,
  NavItem,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const siteConfig = {
  name: "Hemraj Pakhrin",
  firstName: "Hemraj",
  role: "Aspiring Software Developer & Web Designer",
  description:
    "Portfolio of Hemraj Pakhrin, an aspiring software developer and web designer with hands-on experience in HTML, CSS, JavaScript, and computer hardware maintenance.",
  email: "hemrajtamang76@gmail.com",
  phoneDisplay: "+977 9864030383",
  phoneHref: "tel:+9779864030383",
  facebookUrl: "https://www.facebook.com/share/1AY9RTCRwb/",
  githubUrl: "https://github.com/pakhrinhemraj-ship-it",
  portfolioRepoUrl: "https://github.com/pakhrinhemraj-ship-it/Portfolio",
} as const;

export const navItems: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const aboutParagraphs: readonly string[] = [
  "I am a motivated and enthusiastic aspiring web developer with hands-on knowledge of HTML, CSS, and basic JavaScript. I possess a foundational understanding of SDLC, DBMS, and programming languages such as C, C++, and Java.",
  "I am experienced in computer hardware and software maintenance, including system setup and troubleshooting. I am a quick learner with a strong interest in building responsive, user-friendly web applications and continuously improving my technical skills in the software development field.",
];

export const highlights: readonly Highlight[] = [
  {
    title: "Responsive Frontend Development",
    description:
      "Building responsive, accessible, and user-friendly interfaces using HTML5, CSS3, JavaScript, React.js, and modern frontend technologies.",
    icon: "code",
  },
  {
    title: "Strong fundamentals",
    description:
      "Foundational knowledge of SDLC, DBMS, and programming with C, C++, Java and C#.",
    icon: "database",
  },
  {
    title: "Practical IT support",
    description:
      "Computer hardware and software maintenance, including system setup and troubleshooting.",
    icon: "wrench",
  },
];

export const experience: readonly ExperienceItem[] = [
  {
    role: "Frontend Developer Intern",
    company: "Avenir Tech",
    period: "2082/09/20 – 2083/03/20",
    duration: "6 months",
    highlights: [
      "Developed and maintained responsive web interfaces using React.js and Tailwind CSS.",
      "Collaborated with the development team to build and ship new frontend features.",
      "Translated UI/UX designs into clean, functional, and cross-browser compatible code.",
      "Participated in code reviews and improved code quality through feedback and iteration.",
    ],
  },
  {
    role: "IT Support Intern",
    company: "Bapu Supplier",
    period: "2079 – 2080 BS",
    duration: "approx. 2022 – 2023",
    highlights: [
      "Maintained computer hardware and software across the organisation, reducing downtime.",
      "Performed OS installations, system configuration, and network troubleshooting.",
      "Supported day-to-day technical operations including device setup and user assistance.",
      "Documented recurring issues and proposed solutions to improve support efficiency.",
    ],
  },
];

export const education: readonly EducationItem[] = [
  {
    institution: "Makawanpur Multiple Campus",
    qualification: "BICTE (Bachelor of Information Communication Technology)",
    period: "7th semester running",
    description:
      "Building a strong foundation in information communication technology, programming, and database systems.",
  },
  {
    institution: "Shree Devaki Mavi Technical School",
    qualification: "Grade 12 (XII) — Computer Science",
    period: "Passed out in 2080",
    description:
      "Completed higher secondary education with a computer science focus.",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Frontend",
    description:
      "Building responsive, accessible, and user-friendly web interfaces using modern frontend technologies.",
    icon: "code",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Programming & Data",
    description:
      "Core computer science and programming fundamentals used to approach problems logically.",
    icon: "database",
    skills: ["C", "C++", "Java", "C#", "DBMS", "SDLC"],
  },
  {
    title: "IT & Hardware",
    description:
      "Hands-on maintenance, setup, and troubleshooting for computer systems.",
    icon: "wrench",
    skills: ["Computer Hardware Repair", "System Setup"],
  },
  {
    title: "AI Tools",
    description:
      "Using AI-powered development tools to assist with coding, debugging, and improving development workflows.",
    icon: "bot",
    skills: ["OpenCode CLI"],
  },
];

export const projects: readonly Project[] = [
  {
    title: "booksatau.com",
    description:
      "A modern book-focused web platform designed to make discovering and exploring books easier through a responsive, user-friendly digital experience.",
    tags: ["HTML", "Next.js", "TypeScript", "Tailwindcss"],
    kind: "Academic project",
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern and responsive developer portfolio showcasing my frontend development skills, professional experience, and projects, built with Next.js, TypeScript, and Tailwind CSS.",
    tags: ["HTML", "Next.js", "TypeScript", "Tailwindcss"],
    kind: "Personal project",
    href: siteConfig.portfolioRepoUrl,
    linkLabel: "View on GitHub",
  },
];

export const contactMethods: readonly ContactMethod[] = [
  {
    label: "Facebook",
    value: "Connect with me",
    href: siteConfig.facebookUrl,
    icon: "facebook",
    external: true,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: "mail",
  },
  {
    label: "Phone",
    value: siteConfig.phoneDisplay,
    href: siteConfig.phoneHref,
    icon: "phone",
  },
];
