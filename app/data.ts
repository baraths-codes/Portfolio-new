export type Project = {
  slug: string; number: string; title: string; category: string; summary: string;
  overview: string; stack: string; github?: string; live?: string; preview: "ledger" | "alumni";
  screenshot?: string; screenshotAlt?: string;
};
export const projects: Project[] = [
  {
    slug: "namathu-kanakku", number: "01", title: "Namathu Kanakku",
    category: "PRIVATE BUSINESS LEDGER", summary: "A private, mobile-first ledger designed to make everyday business tracking simpler.",
    overview: "Namathu Kanakku is a private ledger application built around the daily workflow of a small ironing business. It helps manage customer balances, payments and pending work through a simple mobile-first interface. The application is designed for private use across two paired devices.",
    stack: "Next.js, Supabase, Tailwind CSS",
    live: "https://namathu-kanakku.vercel.app", preview: "ledger",
    screenshot: "/images/namathu-kanakku-dashboard.webp",
    screenshotAlt: "Namathu Kanakku mobile dashboard showing pending balances, customers, billing and payments."
  },
  {
    slug: "alumni-association-platform", number: "02", title: "Alumni Association Platform",
    category: "WEB APPLICATION", summary: "A platform concept focused on connecting alumni and students through a shared digital space.",
    overview: "The Alumni Association Platform is a web application project focused on supporting communication and engagement between an institution's alumni and current students. Project-specific implementation details and public links can be added once the repository and feature scope are confirmed.",
    stack: "Web application development",
    preview: "alumni"
  }
];
