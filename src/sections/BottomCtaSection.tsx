"use client";

import React from "react";
import { CheckCircle2, Mail, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";

import { Button } from "../components/Button";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function BottomCtaSection({
  niche = "roofer",
  config,
  companyName,
}: {
  niche?: string;
  config?: NicheConfig;
  companyName?: string;
}) {
  const resolvedConfig = config ?? getNicheConfig("roofer");
  const resolvedCompanyName = companyName?.trim() ? companyName.trim() : resolvedConfig.companyName;
  const [footerFormStatus, setFooterFormStatus] = React.useState<
    "idle" | "submitting" | "success"
  >("idle");

  const handleFooterQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFooterFormStatus("submitting");
    window.setTimeout(() => {
      setFooterFormStatus("success");
    }, 1500);
  };

  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div className="absolute inset-0">
        <img
          src={`/niches/${encodeURIComponent(niche)}/${resolvedConfig.bottomCtaImage}`}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--c2)_80%,transparent)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[color-mix(in_srgb,var(--c2)_78%,transparent)] via-[color-mix(in_srgb,var(--c2)_68%,transparent)] to-[color-mix(in_srgb,var(--c2)_55%,transparent)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 text-white">
            <p className="text-[color-mix(in_srgb,var(--c1)_65%,white)] font-semibold tracking-wider text-sm uppercase mb-3">
              Neem contact op
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Neem contact op — Snel antwoord, vrijblijvend
            </h2>
            <p className="text-white/85 mt-4 text-lg leading-relaxed">
              Vertel ons wat u nodig heeft en we komen terug met een oplossing. Bel ons direct voor spoedgevallen.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <a
                href="tel:0522251941"
                className="group rounded-2xl bg-white/10 border border-white/15 backdrop-blur px-5 py-4 hover:bg-white/15 transition"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold leading-tight">Bel direct</p>
                    <p className="text-white/85 text-sm mt-1">0522 251 941</p>
                    <p className="text-[color-mix(in_srgb,var(--c1)_65%,white)] text-xs mt-1">
                      Bereikbaar tijdens kantooruren
                    </p>
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/447700900000?text=${encodeURIComponent(
                  `Hi ${resolvedCompanyName} — I'd like a free quote please.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl bg-white/10 border border-white/15 backdrop-blur px-5 py-4 hover:bg-white/15 transition"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold leading-tight">WhatsApp</p>
                    <p className="text-white/85 text-sm mt-1">Quick photos & a rough estimate</p>
                    <p className="text-[color-mix(in_srgb,var(--c1)_65%,white)] text-xs mt-1">
                      Typical reply within 1–2 hours
                    </p>
                  </div>
                </div>
              </a>

              <a
                href="mailto:info@revamo.nl"
                className="group rounded-2xl bg-white/10 border border-white/15 backdrop-blur px-5 py-4 hover:bg-white/15 transition sm:col-span-2"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold leading-tight">E-mail</p>
                    <p className="text-white/85 text-sm mt-1">info@revamo.nl</p>
                    <p className="text-[color-mix(in_srgb,var(--c1)_65%,white)] text-xs mt-1">
                      Reactie binnen 1 werkdag
                    </p>
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 text-white/85">
              <ShieldCheck className="w-5 h-5 text-[color-mix(in_srgb,var(--c1)_65%,white)]" />
              <span className="text-sm">Volledig gecertificeerd • Transparante communicatie • Heldere afspraken</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-white/90 backdrop-blur shadow-2xl overflow-hidden">
              <div className="p-6 sm:p-8">
                {footerFormStatus === "success" ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-green-600" />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-slate-900">Request sent</h3>
                    <p className="mt-2 text-slate-600">
                      Thanks — we’ll be in touch shortly to confirm details and arrange a visit.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => setFooterFormStatus("idle")}
                    >
                      Send another request
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">Offerte aanvragen</h3>
                        <p className="text-slate-600 mt-1">Wij nemen zo snel mogelijk contact met u op.</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--c1)_10%,white)] border border-[color-mix(in_srgb,var(--c1)_25%,white)] px-3 py-1.5 text-xs font-semibold text-[var(--c1)]">
                        <Send className="w-4 h-4" />
                        Snel en makkelijk
                      </div>
                    </div>

                    <form onSubmit={handleFooterQuoteSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-sm font-semibold text-slate-700">Naam</label>
                          <input
                            type="text"
                            required
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white"
                            placeholder="Uw naam"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-sm font-semibold text-slate-700">Plaats</label>
                          <input
                            type="text"
                            required
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white"
                            placeholder="Bijv. Meppel"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-sm font-semibold text-slate-700">Telefoon</label>
                          <input
                            type="tel"
                            required
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white"
                            placeholder="Bijv. 06 12345678"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-sm font-semibold text-slate-700">E-mail (optioneel)</label>
                          <input
                            type="email"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white"
                            placeholder="naam@bedrijf.nl"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-sm font-semibold text-slate-700">Service</label>
                          <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white">
                            {resolvedConfig.services.map((s) => (
                              <option key={s.title}>{s.title}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-sm font-semibold text-slate-700">Urgentie</label>
                          <select className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white">
                            <option>Zo snel mogelijk</option>
                            <option>Binnen 7 dagen</option>
                            <option>Binnen 30 dagen</option>
                            <option>Ik wil alleen een offerte</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Details</label>
                        <textarea
                          rows={4}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition-all bg-white resize-none"
                          placeholder="Beschrijf kort de situatie en om welk onderdeel het gaat."
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
                        <p className="text-xs text-slate-500">
                          Uw gegevens zijn veilig. Wij delen deze nooit met derden.
                        </p>
                        <Button type="submit" disabled={footerFormStatus === "submitting"}>
                          {footerFormStatus === "submitting" ? "Verzenden..." : "Aanvraag versturen"}
                        </Button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
