import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Dock } from "@/components/dock";
import { Plus_Jakarta_Sans, Lora, Geist_Mono } from "next/font/google";

const primaryFont = Plus_Jakarta_Sans({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const secondaryFont = Lora({
  variable: "--font-secondary",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shashank Pandit | Senior Staff Software Engineer & Architect",
  description: "Senior Software Engineer & Architect with 10+ years of experience building high-performance web applications, distributed systems, and clean frontends. Portfolio featuring projects, experience timeline, and engineering blog.",
  keywords: ["Next.js", "React", "TypeScript", "Software Engineer Portfolio", "Staff Engineer", "Solutions Architect"],
  openGraph: {
    title: "Shashank Pandit | Senior Staff Software Engineer & Architect",
    description: "Portfolio of Shashank Pandit showcasing 10+ years of engineering excellence, web architecture, and fullstack applications.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${primaryFont.variable} ${secondaryFont.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-300 pb-20">
        <ThemeProvider defaultTheme="dark">
          <Header />
          <main className="flex-grow pt-24">
            {children}
          </main>
          <Footer />
          <Dock />
        </ThemeProvider>
      </body>
    </html>
  );
}

