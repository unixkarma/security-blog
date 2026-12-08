import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nicolas Bohorquez — Security Writeups",
    template: "%s — Nicolas Bohorquez",
  },
  description:
    "Offensive-security writeups and notes by Nicolas Bohorquez — retired Hack The Box machines, web exploitation, and full-stack security.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-[var(--border)]">
          <nav className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
            <Link href="/" className="font-mono text-sm">
              <span className="accent">~/</span>nico
            </Link>
            <div className="flex items-center gap-5 text-sm text-[var(--muted)]">
              <Link href="/writeups" className="hover:text-[var(--text)]">
                Writeups
              </Link>
              <Link href="/videos" className="hover:text-[var(--text)]">
                Videos
              </Link>
              <a
                href="https://github.com/unixkarma"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--text)]"
              >
                GitHub
              </a>
              <a
                href="https://app.hackthebox.com/users/1953006"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--text)]"
              >
                HTB
              </a>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12">
          {children}
        </main>

        <footer className="border-t border-[var(--border)]">
          <div className="mx-auto max-w-3xl px-5 py-6 font-mono text-xs text-[var(--muted)]">
            Nicolas Bohorquez · Quito, Ecuador · built with Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}
