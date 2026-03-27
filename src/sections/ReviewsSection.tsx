import React from "react";
import { BadgeCheck, Star } from "lucide-react";

import { SectionHeading } from "../components/SectionHeading";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function ReviewsSection({
  config,
  companyName,
}: {
  config?: NicheConfig;
  companyName?: string;
}) {
  const resolvedConfig = config ?? getNicheConfig("roadfix");
  const resolvedCompanyName = companyName?.trim() ? companyName.trim() : resolvedConfig.companyName;
  const reviews = [
    {
      text: `Vaste prijs zoals afgesproken — geen gedoe aan de telefoon. ${resolvedCompanyName} stond er snel bij langs de A15.`,
      author: "Jan Smit",
      location: "Rotterdam",
      date: "2 weken geleden",
    },
    {
      text: "Auto na verkoop netjes opgehaald in Amsterdam en afgeleverd in Utrecht. Sleutels en papieren verliepen vlekkeloos.",
      author: "Pieter de Vries",
      location: "Utrecht",
      date: "1 maand geleden",
    },
    {
      text: "Online verkocht en toch zorgeloos transport nodig. Van Groningen naar Den Haag — communicatie helder en voertuig strak op tijd.",
      author: "Klaas de Boer",
      location: "Den Haag",
      date: "2 maanden geleden",
    },
  ];
  return (
    <section id="reviews" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="Ervaringen" center>
          Wat Onze Klanten Zeggen
        </SectionHeading>

        <div className="max-w-3xl mx-auto mb-10">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                  <img src="/google-g.png" alt="Google" className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-extrabold text-slate-900 leading-none">4.9</span>
                    <div className="flex items-center text-yellow-500">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-slate-600">gemiddelde op Google</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    <span className="font-semibold text-slate-900">Positieve reviews</span> benadrukken de
                    geen-gedoe aanpak bij pech en zorgvuldige afhandeling na verkoop.
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm">
                <BadgeCheck className="w-4 h-4 text-[var(--c1)]" />
                Geverifieerde Google Reviews
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-[color-mix(in_srgb,var(--c1)_18%,white)] rounded-full flex items-center justify-center text-[var(--c1)] font-bold">
                    {review.author[0]}
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm leading-tight">{review.author}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <BadgeCheck className="w-4 h-4 text-[var(--c1)]" />
                      <span className="text-xs font-semibold text-slate-600">Geverifieerde Google review</span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 border border-slate-200 px-3 py-1.5">
                  <img src="/google-g.png" alt="Google" className="w-4 h-4" />
                  <span className="text-xs font-semibold text-slate-700">Google</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-500">{review.date}</span>
              </div>

              <p className="text-slate-700 mt-4 leading-relaxed">“{review.text}”</p>

              <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-600">{review.location}</span>
                <span>Geplaatst op Google</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
