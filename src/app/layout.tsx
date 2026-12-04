import type { Metadata } from "next";
import { Merriweather, Source_Sans_3 } from "next/font/google";
import DemoBanner from "@/components/demo/DemoBanner";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import "./globals.scss";

const merriewather = Merriweather({
  subsets: ["latin"],
  variable: "--font-merriweather",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  title: "EverRoof | Roofing in Boca Raton, FL (Demo)",
  description: "Demo website for EverRoof, a fictional roofing company in Boca Raton, FL.",
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${merriewather.variable} ${sourceSans.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <DemoBanner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}