import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Open_Sans as OpenSans, Roboto } from "next/font/google";

const openSans = OpenSans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans"
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-roboto"
});

export const metadata: Metadata = {
  title: {
    default: "Danyar Academy | Master Computer Skills & AI",
    template: "%s | Danyar Academy"
  },
  description:
    "Danyar Academy delivers expert-led courses in AI, Web Development, and Data Science. Enroll today to accelerate your tech career.",
  keywords: [
    "Danyar Academy",
    "AI courses",
    "web development training",
    "data science bootcamp",
    "online computer skills"
  ],
  metadataBase: new URL("https://agentic-fcd736e9.vercel.app"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Danyar Academy | Master Computer Skills & AI",
    description:
      "Join Danyar Academy to access world-class training in artificial intelligence, web development, and data science.",
    url: "https://agentic-fcd736e9.vercel.app",
    siteName: "Danyar Academy",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Danyar Academy | Master Computer Skills & AI",
    description:
      "Fast-track your tech career with Danyar Academy's expert-led courses in AI, web development, and data science."
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${roboto.variable}`}>{children}</body>
    </html>
  );
}
