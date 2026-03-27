import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "../sections/Header";
import { BrandTitle } from "../components/BrandTitle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Trade Demo Engine",
  description: "Stateless URL-driven demo sites for local service businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Suspense fallback={null}>
          <Header />
          <BrandTitle />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
