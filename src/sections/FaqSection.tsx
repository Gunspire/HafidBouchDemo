import React from "react";

import { FAQItem } from "../components/FAQItem";
import { SectionHeading } from "../components/SectionHeading";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function FaqSection({ config }: { config?: NicheConfig }) {
  const faqs = [
    {
      q: "Hoe werkt het vaste tarief voor pechhulp?",
      a: "U krijgt vooraf een transparante vaste prijs voor de pechhulp, ongeacht tijdstip of locatie in Nederland. Zo weet u waar u aan toe bent — zonder verborgen kosten achteraf.",
    },
    {
      q: "Wat regelt u bij ophaling na autoverkoop?",
      a: "Wij halen het voertuig professioneel op en transporteren het veilig naar de nieuwe eigenaar of een opslaglocatie. Optioneel verzorgen we sleuteloverdracht en administratieve ondersteuning.",
    },
    {
      q: "Bent u landelijk bereikbaar?",
      a: "Ja. Met een eigen wagenpark zijn we 24/7 inzetbaar voor spoeddiensten door heel Nederland. Het kantoor is maandag t/m vrijdag bereikbaar tussen 09:00 en 17:00.",
    },
    {
      q: "Kunnen jullie alternatief vervoer regelen?",
      a: "Ja. Afhankelijk van de situatie kunnen we een taxi of leenauto voor u regelen terwijl wij uw voertuig afhandelen.",
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="Veelgestelde vragen" center>
          Pechhulp & voertuigtransport
        </SectionHeading>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-2">
          {faqs.map((f) => (
            <FAQItem key={f.q} question={f.q} answer={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
