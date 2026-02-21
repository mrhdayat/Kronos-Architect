import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import PageTransition from "@/components/PageTransition";
import Header from "@/components/Header";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kronos Architect — Monumental Minimalism",
  description: "A luxury minimalist architecture firm portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable}`}>
      <body suppressHydrationWarning className="antialiased font-sans bg-base text-charcoal selection:bg-charcoal selection:text-base overflow-x-hidden">
        <Preloader />
        <CustomCursor />
        <PageTransition>
          <Header />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </PageTransition>
      </body>
    </html>
  );
}
