import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BackToTop, ScrollProgress } from "@/components/ScrollUi";
import Motion from "@/components/Motion";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | IT, Digital Marketing & SEO Company in Mohali`,
    template: `%s | ${site.name}`,
  },
  description:
    "Wrendford Technologies LLP delivers custom software, web development, digital marketing and result-driven SEO for growing businesses. Based in Mohali, Punjab.",
  keywords: [
    "IT company Mohali",
    "software development Mohali",
    "digital marketing agency Punjab",
    "SEO services Mohali",
    "web design Mohali",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <Motion />
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
