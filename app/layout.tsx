import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Barath M. — Aspiring Software Engineer",
  description: "Barath M. is a Computer Science and Engineering student building practical software and solving real-world problems.",
  openGraph: { title: "Barath M. — Aspiring Software Engineer", description: "Software development, problem-solving and technology.", type: "website" },
  icons: { icon: "/favicon.svg" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
