// Tüm sayfaların ortak iskeleti: font, tema, üst menü ve içerik alanı.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import { CalendarCheckIcon, PlusIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Etkinlik Kayıt",
  description: "Etkinlik oluşturma, katılımcı kaydı ve check-in uygulaması",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-theme, sayfa boyanmadan önce satır içi script ile atandığı için uyarı bastırılır.
    <html lang="tr" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="site-title">
              <span className="site-logo">
                <CalendarCheckIcon />
              </span>
              Etkinlik Kayıt
            </Link>
            <nav className="site-nav">
              <Link href="/events/new" className="button">
                <PlusIcon />
                Yeni etkinlik
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
