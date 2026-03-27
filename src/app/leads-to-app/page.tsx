import type { Metadata } from "next";
import React from "react";

import { Footer } from "../../sections/Footer";
import { LeadsToAppSection } from "../../sections/LeadsToAppSection";
import { parseBrand } from "../../lib/brand";
import { getNicheConfig } from "../../lib/niches";

export const metadata: Metadata = {
  title: "Leads to App",
  description: "Demo: website form submissions delivered instantly to your phone via our agency app.",
};

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LeadsToAppPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const brand = parseBrand(sp);
  const config = getNicheConfig(brand.niche);
  const companyName = brand.companyName || config.companyName;
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <style>{`:root{--c1:${brand.primaryColor};--c2:${brand.secondaryColor};}`}</style>
      <main>
        <LeadsToAppSection companyName={companyName} brandQuery={brand.brandQuery} />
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


