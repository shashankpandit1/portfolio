import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Dock } from "@/components/dock";
import { Preloader } from "@/components/preloader";
export const metadata: Metadata = {
  title: "Shashank Pandit | Software Engineer",
  description: "Software Engineer with 6 months of professional experience building high-performance web applications, distributed RESTful APIs, and AI/IoT solutions with Next.js, React, Node.js, and Python.",
  keywords: ["Next.js", "React", "TypeScript", "Node.js", "Python", "Software Engineer Portfolio", "Shashank Pandit"],
  openGraph: {
    title: "Shashank Pandit | Software Engineer",
    description: "Portfolio of Shashank Pandit showcasing production engineering experience, AI platforms, IoT solutions, and fullstack applications.",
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
      className="h-full antialiased scroll-smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-300 pb-20">
        <ThemeProvider defaultTheme="dark">
          <Preloader />
          <Header />
          <main className="grow pt-24">
            {children}
          </main>
          <Footer />
          <Dock />
        </ThemeProvider>
      </body>
    </html>
  );
}

