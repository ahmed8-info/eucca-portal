import type { Metadata } from "next";
import localFont from "next/font/local";
import { assetPath } from "@/lib/assetPath";
import "./globals.css";

const pagella = localFont({
  src: [
    { path: "../assets/fonts/texgyrepagella-regular.otf", weight: "400", style: "normal" },
    { path: "../assets/fonts/texgyrepagella-italic.otf", weight: "400", style: "italic" },
    { path: "../assets/fonts/texgyrepagella-bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-pagella",
  display: "swap",
});

const heros = localFont({
  src: [
    { path: "../assets/fonts/texgyreheros-regular.otf", weight: "400", style: "normal" },
    { path: "../assets/fonts/texgyreheros-italic.otf", weight: "400", style: "italic" },
    { path: "../assets/fonts/texgyreheros-bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-heros",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EU.C.C.A — European Council for Culture Affairs",
  description:
    "Official gateway of the European Council for Culture Affairs (EU.C.C.A) — connecting Europe with the world across culture, science, education, and all 24 official European languages.",
  icons: {
    icon: assetPath("/brand/favicon.svg"),
    apple: assetPath("/brand/favicon.svg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pagella.variable} ${heros.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
