import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Barath M. — Frontend Developer",
  description: "Barath M. is a frontend developer and Computer Science and Engineering student focused on responsive interfaces, UX/UI, and useful digital experiences.",
  openGraph: { title: "Barath M. — Frontend Developer", description: "Responsive web interfaces, thoughtful UX/UI, and useful digital experiences.", type: "website" },
  icons: { icon: "/favicon.svg" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
