import type { Metadata } from "next";
import DemoBanner from "@/components/demo/DemoBanner";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import "./globals.scss";

export const metadata: Metadata = {
  title: "EverRoof | Roofing in Boca Raton, FL (Demo)",
  description: "Demo website for EverRoof, a fictional roofing company in Boca Raton, FL.",
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <DemoBanner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}