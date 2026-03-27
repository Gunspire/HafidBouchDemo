import React from "react";
import {
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Star,
} from "lucide-react";

import { SectionHeading } from "../components/SectionHeading";
import { NicheImage } from "../components/NicheImage";
import type { NicheConfig } from "../lib/niches";

export function WhyChooseUs({
  niche,
  config,
  companyName,
}: {
  niche: string;
  config: NicheConfig;
  companyName?: string;
}) {
  return (
    <section className="bg-white py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <SectionHeading subtitle={`Waarom ${companyName || config.companyName}`} className="mb-8">
              Betrouwbaar op de weg
            </SectionHeading>

            <p className="text-slate-600 leading-relaxed text-base md:text-lg max-w-2xl">
              Klantgerichte diensten met focus op snelheid, transparantie en vast tarief — van pechhulp tot zorgvuldig
              voertuigtransport na verkoop.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              {[
                { value: "28", label: "Medewerkers", icon: Award },
                { value: "450+", label: "Voertuigen opgehaald (2025)", icon: Building2 },
                { value: "2022", label: "Opgericht (BV)", icon: Star },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--c1)_12%,white)] border border-[color-mix(in_srgb,var(--c1)_18%,white)] flex items-center justify-center shrink-0">
                    <s.icon className="w-5 h-5 text-[var(--c1)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xl font-extrabold text-slate-900 leading-none">{s.value}</p>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--c1)_18%,white)] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-[var(--c1)]" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Landelijke dekking</p>
                    <p className="text-slate-600 text-sm mt-1">
                      Eigen wagenpark inzetbaar door heel Nederland, inclusief snelle inzet langs onder meer de A15 en A12.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--c1)_18%,white)] flex items-center justify-center">
                    <BadgeCheck className="w-5 h-5 text-[var(--c1)]" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Vast tarief</p>
                    <p className="text-slate-600 text-sm mt-1">
                      Heldere prijzen voor pechhulp — geen verrassingen door tijdstip of locatie binnen Nederland.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--c1)_18%,white)] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[var(--c1)]" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Ophaalservice na verkoop</p>
                    <p className="text-slate-600 text-sm mt-1">
                      Veilig transport voor particulier en dealer, met optionele sleuteloverdracht en administratieve
                      ondersteuning.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--c1)_18%,white)] flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[var(--c1)]" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Alternatief vervoer</p>
                    <p className="text-slate-600 text-sm mt-1">
                      Waar nodig regelen we taxi of leenauto, en voeren we kleine reparaties ter plaatse uit als dat kan.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 shadow-lg overflow-hidden">
              <div className="aspect-[4/5] relative">
                <NicheImage
                  niche={niche}
                  src={config.whyChooseImage}
                  alt={`Completed ${config.tradePlural.toLowerCase()} work`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-slate-900/10 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
