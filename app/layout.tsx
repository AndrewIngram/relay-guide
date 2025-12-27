import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Relay Guide - Learn Relay with Next.js",
  description: "A comprehensive tutorial series for Relay GraphQL client with Next.js App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto">
              <nav className="flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold">
                  Relay Guide
                </Link>
                <div className="space-x-4">
                  <Link href="/tutorials" className="hover:text-gray-300">
                    Tutorials
                  </Link>
                  <a
                    href="https://relay.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-300"
                  >
                    Relay Docs
                  </a>
                </div>
              </nav>
            </div>
          </header>
          <main className="flex-grow container mx-auto p-6">
            {children}
          </main>
          <footer className="bg-gray-100 dark:bg-gray-900 p-4 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2024 Relay Guide. Built with Next.js and Relay.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
