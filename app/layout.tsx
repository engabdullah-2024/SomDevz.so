// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/site/theme-provider";
import { SiteHeader } from "./components/site/site-header";
import { SiteFooter } from "./components/site/site-footer"; // ✅ import footer

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SomDevz — Code. Collaborate. Empower Somali Developers.",
  description:
    "A modern, inclusive hub where Somali developers discover projects, collaborate, learn, and showcase community impact.",
};

export type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={[
          geistSans.variable,
          geistMono.variable,
          "min-h-screen bg-background text-foreground antialiased",
        ].join(" ")}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* 👇 Global header */}
          <SiteHeader />

          {/* Page content */}
          <main id="content">{children}</main>

          {/* 👇 Global footer */}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
