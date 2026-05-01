import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Ergi Lama | Full-Stack Software Developer",
  description:
    "Full-Stack Software Developer with 3 years of experience building scalable web applications, admin dashboards, e-commerce platforms, mobile-first apps, and backend APIs using React, Next.js, Node.js, NestJS, TypeScript, and MySQL.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "NestJS Developer",
    "TypeScript Developer",
    "Albania Developer",
    "Software Developer",
    "Web Developer",
    "React Native Developer",
  ],
  openGraph: {
    title: "Ergi Lama | Full-Stack Software Developer",
    description:
      "Portfolio of Ergi Lama, a full-stack software developer building scalable platforms, dashboards, e-commerce products, and mobile-first applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}
