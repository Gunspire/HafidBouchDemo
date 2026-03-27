import type { Metadata } from "next";
import React from "react";

import { QuotePreview } from "../../components/QuotePreview";
import { parseBrand } from "../../lib/brand";
import { getNicheConfig } from "../../lib/niches";

export const metadata: Metadata = {
  title: "Quote Preview",
  description: "Preview and print a quote PDF.",
};

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function QuotePreviewPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const brand = parseBrand(sp);
  const config = getNicheConfig(brand.niche);
  const companyName = brand.companyName || config.companyName;
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <style>{`:root{--c1:${brand.primaryColor};--c2:${brand.secondaryColor};}`}</style>
      <QuotePreview niche={brand.niche} companyName={companyName} logoUrl={brand.logoUrl} brandQuery={brand.brandQuery} />
    </div>
  );
}


