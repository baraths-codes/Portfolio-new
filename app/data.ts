export type Project = {
  slug: string; number: string; title: string; category: string; summary: string;
  overview: string; stack: string; github?: string; live?: string; preview: "ledger" | "chatbot" | "alumni";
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
    slug: "customer-support-chatbot", number: "02", title: "AI-Powered Customer Support Chatbot",
    category: "NATURAL LANGUAGE PROCESSING", summary: "An intent-based chatbot that maps customer questions to relevant support responses.",
    overview: "This project explores an NLP-based customer support assistant. It uses text preprocessing and TF-IDF features with a Logistic Regression classifier to identify user intents, with a Flask backend and a lightweight web interface.",
    stack: "Python, NLTK, TF-IDF, Logistic Regression, Flask, HTML, CSS, JavaScript",
    github: "https://github.com/baraths-codes/customer-support-chatbot", preview: "chatbot"
  },
  {
    slug: "alumni-association-platform", number: "03", title: "Alumni Association Platform",
    category: "WEB APPLICATION", summary: "A platform concept focused on connecting alumni and students through a shared digital space.",
    overview: "The Alumni Association Platform is a web application project focused on supporting communication and engagement between an institution's alumni and current students. Project-specific implementation details and public links can be added once the repository and feature scope are confirmed.",
    stack: "Web application development",
    preview: "alumni"
  }
];
