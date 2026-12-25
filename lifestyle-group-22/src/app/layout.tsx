import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { company } from "@/data/properties";
import { InquiryProvider } from "@/components/InquiryContext";
import { BackgroundGL } from "@/components/BackgroundGL";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { WelcomeModal } from "@/components/WelcomeModal";
import { ChatWidget } from "@/components/ChatWidget";
import { PrivateOffice } from "@/components/PrivateOffice";

// Both fonts ship with the site (open licences beside them), so a build never depends on Google's font server.
const serif = localFont({ src: "../fonts/cinzel-latin.woff2", weight: "400 900", variable: "--font-serif", display: "swap", adjustFontFallback: "Times New Roman" });
const sans = localFont({ src: "../fonts/plus-jakarta-sans-latin.woff2", weight: "200 800", variable: "--font-sans", display: "swap", adjustFontFallback: "Arial" });

export const metadata: Metadata = {
  title: `${company.name} | Estate plots and private serviced villas near Hyderabad`,
  description: company.positioning,
  metadataBase: new URL(company.siteUrl),
};
export const viewport: Viewport = {
  themeColor: "#F3EFE8",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body>
        <InquiryProvider>
          <Preloader />
          <Cursor />
          <div className="grain" aria-hidden />
          <BackgroundGL />
          <Header />
          <main>{children}</main>
          <PrivateOffice />
          <Footer />
          <MobileBar />
          <WelcomeModal />
          <ChatWidget />
        </InquiryProvider>
      </body>
    </html>
  );
}
