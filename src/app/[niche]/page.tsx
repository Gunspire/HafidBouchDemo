import React from "react";

import { Reveal } from "../../components/Reveal";
import { BeforeAfterSection } from "../../sections/BeforeAfterSection";
import { BottomCtaSection } from "../../sections/BottomCtaSection";
import { ChatWidget } from "../../sections/ChatWidget";
import { CtaBand } from "../../sections/CtaBand";
import { FaqSection } from "../../sections/FaqSection";
import { Footer } from "../../sections/Footer";
import { GallerySection } from "../../sections/GallerySection";
import { HeroSection } from "../../sections/HeroSection";
import { ProjectsSection } from "../../sections/ProjectsSection";
import { ReviewsSection } from "../../sections/ReviewsSection";
import { ServiceAreaSection } from "../../sections/ServiceAreaSection";
import { ServicesSection } from "../../sections/ServicesSection";
import { TrustStrip } from "../../sections/TrustStrip";
import { WhyChooseUs } from "../../sections/WhyChooseUs";
import { getNicheConfig } from "../../lib/niches";
import { parseBrand } from "../../lib/brand";

type PageProps = {
  params: Promise<{ niche: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function first(v: string | string[] | undefined) {
  if (Array.isArray(v)) return v[0] ?? "";
  return v ?? "";
}

export default async function NicheHome({ params, searchParams }: PageProps) {
  const { niche } = await params;
  const config = getNicheConfig(niche);
  const sp = (await searchParams) ?? {};

  const brand = parseBrand(sp, { fallbackNiche: niche });
  const companyName = brand.companyName || config.companyName;
  const location = brand.location || "Meppel";

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <style>{`:root{--c1:${brand.primaryColor};--c2:${brand.secondaryColor};}`}</style>
      <HeroSection niche={niche} config={config} companyName={companyName} location={location} />
      <Reveal>
        <TrustStrip config={config} />
      </Reveal>
      <Reveal>
        <WhyChooseUs niche={niche} config={config} companyName={companyName} />
      </Reveal>
      <Reveal>
        <ServicesSection niche={niche} config={config} />
      </Reveal>
      <Reveal>
        <ProjectsSection niche={niche} config={config} />
      </Reveal>
      <Reveal>
        <ReviewsSection config={config} companyName={companyName} />
      </Reveal>
      <Reveal>
        <GallerySection niche={niche} config={config} />
      </Reveal>
      <Reveal>
        <FaqSection config={config} />
      </Reveal>
      <Reveal>
        <CtaBand niche={niche} config={config} />
      </Reveal>
      <Reveal>
        <ServiceAreaSection config={config} location={location} />
      </Reveal>
      <Reveal>
        <BottomCtaSection niche={niche} config={config} companyName={companyName} />
      </Reveal>
      <Reveal>
        <Footer
          niche={niche}
          config={config}
          companyName={companyName}
          logoUrl={brand.logoUrl}
          brandQuery={brand.brandQuery}
        />
      </Reveal>
      <ChatWidget config={config} companyName={companyName} />
    </div>
  );
}

