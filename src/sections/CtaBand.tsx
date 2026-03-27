import React from "react";

import { Button } from "../components/Button";
import { NicheImage } from "../components/NicheImage";
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from "../lib/company";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function CtaBand({
  niche = "roofer",
  config,
}: {
  niche?: string;
  config?: NicheConfig;
}) {
  const resolvedConfig = config ?? getNicheConfig(niche);
  return (
    <section className="relative overflow-hidden py-10 lg:py-12">
      <div className="absolute inset-0">
        <NicheImage niche={niche} src={resolvedConfig.ctaBandImage} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--c2)_75%,transparent)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[color-mix(in_srgb,var(--c2)_70%,transparent)] via-[color-mix(in_srgb,var(--c2)_60%,transparent)] to-[color-mix(in_srgb,var(--c2)_40%,transparent)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Pech of transport nodig? Wij staan voor u klaar.
        </h2>
        <p className="text-white/85 text-base md:text-lg mb-6 max-w-2xl mx-auto">
          Bel voor spoed 24/7 of laat een bericht achter — vast tarief, landelijke dekking, eigen wagenpark.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="white" size="md" as="a" href="#contact">
            Contact opnemen
          </Button>
          <Button
            variant="outline"
            size="md"
            className="border-white text-white hover:bg-white/10"
            as="a"
            href={`tel:${COMPANY_PHONE_TEL}`}
          >
            Bel {COMPANY_PHONE_DISPLAY}
          </Button>
        </div>
      </div>
    </section>
  );
}
