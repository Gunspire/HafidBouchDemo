import React from "react";

import { FAQItem } from "../components/FAQItem";
import { SectionHeading } from "../components/SectionHeading";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function FaqSection({ config }: { config?: NicheConfig }) {
  const faqs = [
    {
      q: "Abrasieve slijtage",
      a: "Slijtagevorm waarbij oppervlakken of deeltjes over elkaar schuren. Het abrassief bestaat uit een hard en/of scherp materiaal...",
    },
    {
      q: "Fretting (invreting)",
      a: "Fretting is een slijtageverschijnsel dat ontstaat ten gevolge van ongewenste microbeweging tussen...",
    },
    {
      q: "Lagerpassing slijtage",
      a: "Slijtageverschijnsel dat ontstaat ten gevolge van onvoldoende smering of een te hoge belasting.",
    },
    {
      q: "Adhesieve slijtage",
      a: "Slijtagevorm waarbij delen die over elkaar heen glijden kortstondig samensmelten en weer losbreken. Dit treedt onder andere op...",
    },
  ];

  return (
    <section id="faq" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="Slijtage oplossingen" center>
          Wat is uw uitdaging?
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
