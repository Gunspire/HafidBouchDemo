import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "../sections/Header";
import { BrandTitle } from "../components/BrandTitle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RoadFix Nederland B.V.",
  description:
    "Pechhulp op de weg tegen vast tarief en professioneel ophalen na autoverkoop — landelijk, 24/7 spoeddienst.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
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
