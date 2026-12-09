import type { Metadata, Viewport } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import DemoBanner from "@/components/demo/DemoBanner";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import "./globals.scss";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-heading",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "EverRoof | Roofing in Boca Raton, FL (Demo)",
  description:
    "Demo website for EverRoof, a fictional roofing company in Boca Raton, FL.",
  robots: { index: false },
};

export const viewport: Viewport = {
  themeColor: "#faf8f5", // mesma cor do header: a barra do navegador no celular se funde
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} ${sourceSans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
