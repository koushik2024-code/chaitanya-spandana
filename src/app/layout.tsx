import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ClubAssistantWidget } from "@/components/ClubAssistantWidget";

export const metadata: Metadata = {
  title: {
    default: "Chaitanya Spandana | CBIT Hyderabad Social Service Club",
    template: "%s | Chaitanya Spandana — CBIT Hyderabad",
  },
  description:
    "Chaitanya Spandana is the service-oriented student club of Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad, driving 43+ community welfare, education, environmental, and health initiatives since 2022.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ClubAssistantWidget />
      </body>
    </html>
  );
}
