"use client";

import React from "react";
import { BadgeCheck, CheckCircle2, Star } from "lucide-react";

import { Button } from "../components/Button";
import { NicheImage } from "../components/NicheImage";
import { cn } from "../lib/cn";
import type { NicheConfig } from "../lib/niches";

type HeroSectionProps = {
  niche: string;
  config: NicheConfig;
  companyName?: string;
  location?: string;
};

function HeadlineWithCompany({
  template,
  companyName,
  location,
}: {
  template: string;
  companyName: string;
  location: string;
}) {
  const text = template.replaceAll("{companyName}", companyName);
  if (!text.includes("[[LOCATION]]")) {
    return <>{text}</>;
  }
  const [before, ...rest] = text.split("[[LOCATION]]");
  const after = rest.join("[[LOCATION]]");
  return (
    <>
      {before}
      <span className="text-[var(--c1)]">{location}</span>
      {after}
    </>
  );
}

export function HeroSection({ niche, config, companyName, location }: HeroSectionProps) {
  const heroImages = config.heroImages;
  const [heroImageIndex, setHeroImageIndex] = React.useState(0);

  const [formStatus, setFormStatus] = React.useState<"idle" | "submitting" | "success">(
    "idle"
  );

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setHeroImageIndex((i) => (i + 1) % heroImages.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [heroImages.length]);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    window.setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        {heroImages.map((filename, idx) => (
          <NicheImage
            key={filename}
            niche={niche}
            src={filename}
            alt=""
            aria-hidden="true"
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out",
              idx === heroImageIndex ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        <div className="absolute inset-0 bg-slate-900/50 bg-gradient-to-r from-slate-900/70 to-slate-900/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 bg-[color-mix(in_srgb,var(--c1)_25%,transparent)] border border-[color-mix(in_srgb,var(--c1)_35%,transparent)] rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <BadgeCheck className="w-4 h-4 text-[color-mix(in_srgb,var(--c1)_70%,white)]" />
              <span className="text-white/85 text-sm font-medium">{config.heroBadge}</span>
            </div>

            <h1 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-6">
              {companyName ? (
                config.heroHeadlineWithCompany ? (
                  <HeadlineWithCompany
                    template={config.heroHeadlineWithCompany}
                    companyName={companyName}
                    location={location || "Meppel"}
                  />
                ) : (
                  <>
                    {companyName} — {config.tradePlural.toLowerCase()} in{" "}
                    <span className="text-[var(--c1)]">{location || "Meppel"}</span>. Snel antwoord, netjes
                    werk, heldere prijzen.
                  </>
                )
              ) : (
                config.heroTitle
              )}
            </h1>

            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
              {config.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" as="a" href="#contact">
                Neem contact op
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-slate-900"
                as="a"
                href="#projects"
              >
                Case studies
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-slate-700/50">
              <div className="flex flex-col max-w-[200px]">
                <p className="text-slate-200 italic text-sm mb-2">
                  De beste slijtagespecialist die ik ooit heb ingeschakeld. Snel, netjes en professioneel.
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                    J
                  </div>
                  <span className="text-slate-400 text-xs font-bold">James D.</span>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-700"></div>
              <div className="flex flex-col">
                <div className="flex text-yellow-400 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-slate-300 text-sm">4.9/5 from 120+ reviews</span>
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-4 bg-white rounded-2xl shadow-2xl p-6 sm:p-8 transform hover:scale-[1.01] transition-transform duration-300"
            id="contact"
          >
            {formStatus === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Aanvraag verzonden!</h3>
                <p className="text-slate-600">
                  {"We nemen binnen 1 werkdag contact met u op."}
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setFormStatus("idle")}
                >
                  Nog een aanvraag doen
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Neem contact op</h3>
                  <p className="text-slate-500 mt-1">Snel antwoord. Vrijblijvend.</p>
                </div>

                <form onSubmit={handleQuoteSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-slate-700">Naam</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        placeholder="Uw naam"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-slate-700">Bedrijf</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        placeholder="Uw bedrijf"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Telefoon</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="06 12345678"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Service</label>
                    <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white">
                      {config.services.map((s) => (
                        <option key={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Details</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                      placeholder="Beschrijf kort uw uitdaging..."
                    ></textarea>
                  </div>

                  <Button type="submit" className="w-full text-lg" disabled={formStatus === "submitting"}>
                    {formStatus === "submitting" ? "Verzenden..." : "Aanvraag versturen"}
                  </Button>

                  <p className="text-xs text-center text-slate-400 mt-4">
                    Uw gegevens zijn veilig. Wij delen deze niet.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
