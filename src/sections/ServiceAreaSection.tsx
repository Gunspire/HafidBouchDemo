import React from "react";

import { Button } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from "../lib/company";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function ServiceAreaSection({
  config,
  location,
}: {
  config?: NicheConfig;
  location?: string;
}) {
  const resolvedConfig = config ?? getNicheConfig("roofer");
  const resolvedLocation = location?.trim() ? location.trim() : "Rotterdam";
  const mapQuery = "Industrieweg 45, 3044 AT Rotterdam, Nederland";
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHeading subtitle="Werkgebied">
              Vestiging {resolvedLocation} · inzet heel Nederland
            </SectionHeading>

            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Onze hoofdvestiging staat in Rotterdam; pechhulp en ophaalritten rijden we{" "}
              <span className="font-semibold text-slate-900">landelijk</span>, onder meer langs drukke corridors zoals de{" "}
              <span className="font-semibold text-slate-900">A15 en A12</span>. Diensten:{" "}
              <span className="font-semibold text-slate-900">
                {resolvedConfig.services.map((s) => s.title).join(", ")}
              </span>
              .
            </p>

            <div className="mb-8 max-w-sm">
              {[
                {
                  title: "Voorbeelden van inzet",
                  items: ["Amsterdam – Utrecht (ophalen)", "Groningen – Den Haag (transport)", "Snelweg A12 / A15 (pech)"],
                },
              ].map((block) => (
                <div
                  key={block.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
                >
                  <p className="font-bold text-slate-900">{block.title}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {block.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[color-mix(in_srgb,var(--c1)_70%,transparent)]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button as="a" href="#contact">
                Controleer beschikbaarheid
              </Button>
              <Button variant="outline" as="a" href={`tel:${COMPANY_PHONE_TEL}`}>
                Bel {COMPANY_PHONE_DISPLAY}
              </Button>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
              <div className="aspect-square relative">
                <iframe
                  title={`Service area map (${resolvedLocation})`}
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=9&output=embed`}
                />

                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--c1)] bg-[color-mix(in_srgb,var(--c1)_12%,transparent)] shadow-[0_0_0_8px_color-mix(in_srgb,var(--c1)_16%,transparent)]"
                  style={{ width: "72%", height: "72%" }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
