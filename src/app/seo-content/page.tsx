import type { Metadata } from "next";
import React from "react";

import { Footer } from "../../sections/Footer";
import { SeoContentSection } from "../../sections/SeoContentSection";
import { parseBrand } from "../../lib/brand";
import { getNicheConfig } from "../../lib/niches";

export const metadata: Metadata = {
  title: "SEO + Content",
  description: "Demo: on‑page SEO and content that helps Google understand your services and rank you higher.",
};

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SeoContentPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const brand = parseBrand(sp);
  const config = getNicheConfig(brand.niche);
  const companyName = brand.companyName || config.companyName;
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <style>{`:root{--c1:${brand.primaryColor};--c2:${brand.secondaryColor};}`}</style>
      <main>
        <SeoContentSection />
      </main>
      <Footer
        niche={brand.niche}
        config={config}
        companyName={companyName}
        logoUrl={brand.logoUrl}
        brandQuery={brand.brandQuery}
      />
    </div>
  );
}


