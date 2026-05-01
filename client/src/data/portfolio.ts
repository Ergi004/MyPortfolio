import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  Code2,
  Database,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Mail,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";

export type SkillCategory = {
  name: string;
  items: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  location: string;
  type: string;
  description?: string;
  responsibilities: string[];
  tech: string[];
  link?: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  features: string[];
  tech: string[];
  link?: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type StatItem = {
  value: string;
  label: string;
};

export const portfolio = {
  person: {
    name: "Ergi Lama",
    role: "Full-Stack Software Developer",
    experience: "3 years of experience",
    location: "Tirana, Albania",
    email: "ergilama98@gmail.com",
    phone: "+355 68 401 3104",
    github: "https://github.com/Ergi004",
    linkedin: "#",
    resumePath: "/Ergi-Lama-Resume%20(1).pdf",
    availability: "Currently available for full-stack roles and freelance collaborations",
    headline:
      "Full-Stack Software Developer building scalable web platforms, admin dashboards, e-commerce systems, and mobile-first applications.",
    summary:
      "I have 3 years of experience working with React, Next.js, Node.js, NestJS, TypeScript, MySQL, and modern UI systems. I build complete products from frontend to backend, with a focus on clean architecture, performance, and real business value.",
  },
  stats: [
    { value: "3+", label: "Years building production software" },
    { value: "5", label: "Featured platforms across web and mobile" },
    { value: "End-to-end", label: "Ownership from UI to API architecture" },
  ] satisfies StatItem[],
  about: [
    "I am a full-stack developer based in Tirana, Albania, with experience across startups, freelance projects, and company teams.",
    "My work spans research collaboration platforms, e-commerce systems, reservation products, travel booking flows, and gamified mobile experiences.",
    "I am comfortable owning features end-to-end, from responsive UI implementation to backend APIs, deployment workflows, and production debugging.",
  ],
  highlights: [
    {
      title: "Frontend systems",
      description:
        "Responsive product interfaces built with React, Next.js, TypeScript, Tailwind CSS, and reusable component architecture.",
      icon: Code2,
    },
    {
      title: "Backend architecture",
      description:
        "Scalable REST APIs, authentication flows, modular services, data modeling, and SQL-backed application logic.",
      icon: ServerCog,
    },
    {
      title: "AI and integrations",
      description:
        "Recommendation logic, matching systems, and third-party integrations aligned to real business workflows.",
      icon: Bot,
    },
  ] satisfies ServiceItem[],
  skillCategories: [
    {
      name: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Redux Toolkit",
        "React Query",
        "HTML5",
        "CSS3",
        "Responsive Design",
        "Forms and validation",
        "Component architecture",
        "UI/UX implementation",
        "Performance optimization",
        "SSR",
        "SSG",
      ],
    },
    {
      name: "Backend",
      items: [
        "Node.js",
        "NestJS",
        "Express.js",
        "REST APIs",
        "TypeORM",
        "MySQL",
        "SQL",
        "Authentication",
        "Authorization",
        "JWT",
        "Auth0",
        "Better Auth",
        "API validation",
        "Error handling",
        "Logging",
        "Modular architecture",
        "Database migrations",
        "Query optimization",
      ],
    },
    {
      name: "Mobile",
      items: [
        "React Native",
        "Expo",
        "Expo Router",
        "Mobile-first UI",
        "Push notifications",
        "Secure token storage",
        "App state management",
      ],
    },
    {
      name: "DevOps",
      items: [
        "Linux server administration",
        "Nginx",
        "SSL / Let's Encrypt",
        "GitHub Actions",
        "Self-hosted runners",
        "CI/CD",
        "PM2",
        "systemd",
        "VPS deployment",
        "Environment variables",
        "Production debugging",
      ],
    },
    {
      name: "Tools and integrations",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "Swagger",
        "Sanity CMS",
        "GraphQL",
        "REST API integrations",
        "AI-powered recommendation logic",
        "AI-driven matching logic",
        "Gemini AI Studio / integration",
        "Third-party API integrations",
      ],
    },
  ] satisfies SkillCategory[],
  experiences: [
    {
      company: "Match4Research",
      role: "Full Stack Developer",
      dates: "Mar 2025 - Jan 2026",
      location: "Tirana, Albania · Hybrid",
      type: "Full-time",
      description:
        "A digital platform that bridges academia, industry, and public institutions through AI-driven collaboration.",
      responsibilities: [
        "Built a fully responsive frontend using Next.js, Redux Toolkit, Tailwind CSS, and shadcn/ui.",
        "Developed scalable backend services with NestJS, TypeORM, and MySQL.",
        "Designed data models for users, projects, organizations, open calls, industries, and skills.",
        "Integrated Auth0 for secure authentication and role-based access control.",
        "Designed and consumed custom REST APIs.",
        "Implemented AI-driven matching logic for researchers, institutions, and companies.",
        "Worked on EU funding and open-call aggregation workflows.",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
        "shadcn/ui",
        "NestJS",
        "TypeORM",
        "MySQL",
        "REST APIs",
        "Auth0",
        "AI integration",
      ],
      link: "https://match4research.com",
    },
    {
      company: "EasyPay",
      role: "Backend Developer",
      dates: "Jun 2025 - Oct 2025",
      location: "Tirana, Albania · On-site",
      type: "Full-time",
      responsibilities: [
        "Developed and maintained backend services.",
        "Worked with REST APIs, backend architecture, and SQL-based data flows.",
        "Contributed to secure and maintainable backend logic.",
        "Collaborated with team members in an on-site development environment.",
        "Improved backend reliability, data handling, and service structure.",
      ],
      tech: [
        "Node.js",
        "TypeScript",
        "REST APIs",
        "SQL",
        "Backend services",
        "Authentication",
        "Database operations",
      ],
    },
    {
      company: "Freelance",
      role: "Full-Stack Developer",
      dates: "Jan 2025 - Mar 2025",
      location: "Tirana, Albania · Hybrid",
      type: "Freelance",
      description:
        "Korean Beauty Obsession is an e-commerce platform for Korean skincare enthusiasts, offering intelligent product discovery and seamless shopping.",
      responsibilities: [
        "Led development of a niche e-commerce platform focused on Korean skincare products.",
        "Developed a sleek responsive frontend with Next.js, Redux Toolkit, Tailwind CSS, and shadcn/ui.",
        "Created secure backend systems using NestJS, TypeORM, and MySQL.",
        "Built product management, inventory, order, and catalog features.",
        "Integrated Auth0 for secure sign-in and user management.",
        "Built REST APIs for product filtering, user actions, and order processing.",
        "Implemented an AI-powered recommendation engine for skincare product discovery.",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
        "shadcn/ui",
        "NestJS",
        "TypeORM",
        "MySQL",
        "REST APIs",
        "Auth0",
        "AI recommendations",
      ],
      link: "https://kbeauty-obsession.com",
    },
    {
      company: "Honest Solutions LTD",
      role: "Full-Stack Developer",
      dates: "Jul 2024 - Nov 2024",
      location: "Tirana, Albania · On-site",
      type: "Full-time",
      responsibilities: [
        "Worked with React, NestJS, and Next.js to develop new web application features.",
        "Built and improved reusable frontend components.",
        "Optimized UI components for better performance and user experience.",
        "Built secure APIs and managed database integrations.",
        "Improved backend error handling and service reliability.",
        "Implemented server-side rendering and static site generation in Next.js.",
      ],
      tech: [
        "React",
        "Next.js",
        "NestJS",
        "TypeScript",
        "JavaScript",
        "REST APIs",
        "SQL",
        "HTML",
        "CSS",
        "Tailwind CSS",
      ],
    },
    {
      company: "Honest Solutions LTD",
      role: "Software Developer Intern",
      dates: "Mar 2024 - Jun 2024",
      location: "Albania",
      type: "Internship",
      responsibilities: [
        "Assisted in frontend and backend development tasks.",
        "Worked with HTML, CSS, JavaScript, React, and backend APIs.",
        "Learned professional workflows, Git, debugging, and team collaboration.",
        "Supported web features and UI improvements.",
        "Improved problem-solving and software engineering fundamentals.",
      ],
      tech: ["HTML", "CSS", "JavaScript", "React", "Git", "REST APIs"],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      name: "Match4Research",
      link: "https://match4research.com",
      description:
        "AI-powered collaboration platform that connects academia, industry, and public institutions through intelligent matching, open calls, organizations, skills, and project opportunities.",
      features: [
        "AI-driven matching",
        "Researcher, organization, and company profiles",
        "Open calls and funding opportunities",
        "Skills and industries filtering",
        "Role-based authentication",
        "Admin and platform management",
        "REST API architecture",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
        "shadcn/ui",
        "NestJS",
        "TypeORM",
        "MySQL",
        "Auth0",
        "REST APIs",
        "AI logic",
      ],
    },
    {
      name: "Korean Beauty Obsession",
      link: "https://kbeauty-obsession.com",
      description:
        "E-commerce platform for Korean skincare products with product discovery, catalog management, product filtering, orders, and AI-powered recommendations.",
      features: [
        "Product catalog",
        "Product filtering",
        "Inventory and order management",
        "User authentication",
        "AI-powered recommendations",
        "Responsive e-commerce UI",
        "Admin-side product structure",
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
        "shadcn/ui",
        "NestJS",
        "TypeORM",
        "MySQL",
        "Auth0",
        "REST APIs",
      ],
    },
    {
      name: "Timora.al",
      link: "https://www.timora.al/",
      description:
        "A business-to-customer platform where businesses can list goods and customers can buy or reserve products directly from those businesses.",
      features: [
        "Business listings",
        "Product and goods reservation",
        "Customer-facing marketplace structure",
        "Business-facing management features",
        "Reservation and purchase flows",
        "Responsive interface",
      ],
      tech: [
        "React",
        "Next.js",
        "TypeScript",
        "REST APIs",
        "Backend services",
        "Database design",
        "Responsive UI",
      ],
    },
    {
      name: "Global Travel B2B Platform",
      description:
        "A B2B travel booking platform integrated with TourVisio APIs, focused on hotel search, offer grouping, caching, booking flows, and multi-room reservation logic.",
      features: [
        "TourVisio API integration",
        "Hotel search",
        "Offer grouping and deduplication",
        "Booking flow",
        "Multi-room reservation logic",
        "Background cache warming",
        "Redis-style cache strategy",
        "Backend service architecture",
      ],
      tech: [
        "NestJS",
        "Next.js",
        "TypeScript",
        "REST APIs",
        "Redis and cache logic",
        "MySQL",
        "Backend architecture",
        "Third-party API integration",
      ],
    },
    {
      name: "MAD GOAL Mobile App and Admin Dashboard",
      description:
        "A football and gamification mobile app with a companion admin dashboard, including user profiles, gems, rewards, frames, push notifications, and backend API services.",
      features: [
        "React Native mobile app",
        "Expo Router navigation",
        "User profiles",
        "Gems virtual currency",
        "Rewards and frames store",
        "Push notifications",
        "Admin dashboard",
        "Authentication",
        "Backend API",
        "MySQL database",
        "Nginx and Linux deployment",
      ],
      tech: [
        "React Native",
        "Expo Router",
        "Redux Toolkit",
        "Next.js",
        "NestJS",
        "TypeScript",
        "MySQL",
        "Better Auth",
        "Expo Notifications",
        "Nginx",
        "Linux deployment",
      ],
    },
  ] satisfies ProjectItem[],
  services: [
    {
      title: "Full-Stack Web Applications",
      description:
        "Modern platforms using Next.js, React, Node.js, NestJS, TypeScript, and SQL databases with clean architecture.",
      icon: Globe,
    },
    {
      title: "Admin Dashboards",
      description:
        "Role-based dashboards for users, products, reservations, platform content, analytics, and internal operations.",
      icon: LayoutDashboard,
    },
    {
      title: "E-commerce Platforms",
      description:
        "Catalogs, filtering, orders, inventory, authentication, and payment-ready architecture designed for growth.",
      icon: BadgeCheck,
    },
    {
      title: "Mobile-First Applications",
      description:
        "React Native and Expo applications with secure authentication, notifications, and scalable app state.",
      icon: Smartphone,
    },
    {
      title: "API Development",
      description:
        "REST APIs, authentication, database models, business logic, and integration layers built for production use.",
      icon: Database,
    },
    {
      title: "Deployment and Maintenance",
      description:
        "Linux server setup, Nginx, SSL, CI/CD pipelines, PM2, systemd, and production debugging for reliable releases.",
      icon: ShieldCheck,
    },
  ] satisfies ServiceItem[],
  contactMethods: [
    {
      label: "Email",
      value: "ergilama98@gmail.com",
      href: "mailto:ergilama98@gmail.com",
      icon: Mail,
    },
    {
      label: "GitHub",
      value: "github.com/Ergi004",
      href: "https://github.com/Ergi004",
      icon: BriefcaseBusiness,
    },
    {
      label: "Phone",
      value: "+355 68 401 3104",
      href: "tel:+355684013104",
      icon: Wrench,
    },
    {
      label: "Location",
      value: "Tirana, Albania",
      href: "#contact",
      icon: GraduationCap,
    },
  ],
};
