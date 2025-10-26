import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ReduxProvider from "./providers/ReduxProvider";
import { NextIntlClientProvider } from "next-intl";
import LanguageSwitcher from "./components/LanguageSwitcher";
import InitAuthClient from "./components/InitAuthClient";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Ürün Yönetim Sistemi',
  description: 'Next.js ile geliştirilmiş ürün yönetim sistemi',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider>
          <ReduxProvider>
            <InitAuthClient />
            <div className="p-4 border-b border-gray-200">
              <LanguageSwitcher />
            </div>

            <Header />
            {children}
            <Footer />
          </ReduxProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
