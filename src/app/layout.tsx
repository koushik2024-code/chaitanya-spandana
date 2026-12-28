import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PwaRegister } from "@/components/PwaRegister";
import { ClubAssistantWidget } from "@/components/ClubAssistantWidget";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#103A8C" },
    { media: "(prefers-color-scheme: dark)", color: "#070B14" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://chaitanya-spandana.vercel.app"
  ),
  title: {
    default: "Chaitanya Spandana | CBIT Hyderabad Social Service Club",
    template: "%s | Chaitanya Spandana — CBIT Hyderabad",
  },
  description:
    "Chaitanya Spandana is the official student-led social-service club of CBIT Hyderabad, advancing community welfare, education, environmental sustainability, and UN SDGs since 2022.",
  openGraph: {
    type: "website",
    title: "Chaitanya Spandana | CBIT Hyderabad Social Service Club",
    description:
      "Fall into the loop of service — 43+ social initiatives, Voice of Hyderabad, and community impact led by students of CBIT Hyderabad.",
    images: ["/images/chaitanya-spandana-logo.jpg"],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <ThemeProvider>
          <PwaRegister />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-terracotta focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ClubAssistantWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
