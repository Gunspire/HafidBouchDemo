import React from "react";

import { ServiceCard } from "../components/ServiceCard";
import { SectionHeading } from "../components/SectionHeading";
import type { NicheConfig } from "../lib/niches";

export function ServicesSection({ niche, config }: { niche: string; config: NicheConfig }) {
  return (
    <section id="services" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading subtitle="Onze Technieken" center>
        {config.servicesHeading}
      </SectionHeading>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {config.services.slice(0, 6).map((s) => (
          <ServiceCard
            key={s.title}
            title={s.title}
            description={s.description}
            imageNiche={niche}
            imageFilename={s.imageFilename}
            href={s.href ?? "#contact"}
            linkLabel={s.href?.startsWith("/") ? "Lees meer" : "Meer informatie"}
          />
        ))}
      </div>
    </section>
  );
}
