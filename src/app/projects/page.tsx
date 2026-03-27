import type { Metadata } from "next";
import React from "react";

import { Reveal } from "../../components/Reveal";
import { SectionHeading } from "../../components/SectionHeading";
import { ProjectsGallery, type ProjectGalleryItem } from "../../components/ProjectsGallery";
import { ProjectsHero } from "../../components/ProjectsHero";
import { BottomCtaSection } from "../../sections/BottomCtaSection";
import { Footer } from "../../sections/Footer";
import { ReviewsSection } from "../../sections/ReviewsSection";
import { parseBrand } from "../../lib/brand";
import { getNicheConfig } from "../../lib/niches";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore recent projects completed with tidy workmanship and clear results.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects",
    description: "Explore recent projects completed with tidy workmanship and clear results.",
    type: "website",
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects",
    description: "Explore recent projects and request a free quote.",
  },
  robots: { index: true, follow: true },
};

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ProjectsPage({ searchParams }: PageProps) {
  const sp = (await searchParams) ?? {};
  const brand = parseBrand(sp);
  const config = getNicheConfig(brand.niche);
  const companyName = brand.companyName || config.companyName;

  const projectsAll: ProjectGalleryItem[] = [
    ...config.projects.map((p) => ({
      src: p.img, // filename (rendered via NicheImage in ProjectsGallery when niche is provided)
      alt: p.alt,
      title: p.title,
      location: p.loc,
      date: p.date,
      duration: p.duration,
      tags: p.highlights,
    })),
    ...config.gallery.map((g) => ({
      src: g.filename,
      alt: g.alt,
      title: g.alt,
      location: g.location,
      date: "—",
      duration: "—",
      tags: ["Gallery"],
    })),
  ];
  const projects = [...projectsAll.slice(0, 6)];

  return (
    <main className="font-sans">
      <style>{`:root{--c1:${brand.primaryColor};--c2:${brand.secondaryColor};}`}</style>
      <ProjectsHero niche={brand.niche} config={config} companyName={companyName} />

      {/* 3x3 project gallery */}
      <section id="projects" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Portfolio" center>
            Recent projects
          </SectionHeading>

          <ProjectsGallery niche={brand.niche} items={projects} />
        </div>
      </section>

      <Reveal>
        <ReviewsSection config={config} companyName={companyName} />
      </Reveal>
      <Reveal>
        <BottomCtaSection niche={brand.niche} config={config} companyName={companyName} />
      </Reveal>
      <Reveal>
        <Footer
          niche={brand.niche}
          config={config}
          companyName={companyName}
          logoUrl={brand.logoUrl}
          brandQuery={brand.brandQuery}
        />
      </Reveal>
    </main>
  );
}


