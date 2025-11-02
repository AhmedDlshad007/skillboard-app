import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ToastProvider } from "@/components/ToastContainer";
import KeyboardShortcutsProvider from "@/components/KeyboardShortcutsProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SkillBoard - Track Your Skills",
  description: "Personal skill progress tracker and portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background`}>
        <ToastProvider>
          <KeyboardShortcutsProvider>
            <Navbar />
            <main className="min-h-screen">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                {children}
              </div>
            </main>
            <footer className="bg-card border-t border-border mt-12 animate-fade-in-up">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <p className="text-center text-sm text-muted transition-colors hover:text-primary">
                  © 2025 SkillBoard. Track your skills, achieve your goals.
                </p>
              </div>
            </footer>
          </KeyboardShortcutsProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
