export type Project = {
  slug: string; number: string; title: string; category: string; summary: string;
  overview: string; stack: string; github?: string; live?: string; preview: "ledger";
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
  }
];
