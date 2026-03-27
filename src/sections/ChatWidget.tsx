"use client";

import React from "react";
import { CheckCircle2, Mail, MessageCircle, Phone, Send, X } from "lucide-react";

import { Button } from "../components/Button";
import { COMPANY_EMAIL, COMPANY_PHONE_TEL } from "../lib/company";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function ChatWidget({
  config,
  companyName,
}: {
  config?: NicheConfig;
  companyName?: string;
}) {
  const resolvedConfig = config ?? getNicheConfig("roofer");
  const resolvedCompanyName = companyName?.trim() ? companyName.trim() : resolvedConfig.companyName;
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatStatus, setChatStatus] = React.useState<"idle" | "submitting" | "success">("idle");

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setChatStatus("submitting");
    window.setTimeout(() => {
      setChatStatus("success");
    }, 900);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div className="relative">
        {chatOpen && (
          <div className="w-[340px] max-w-[calc(100vw-2.5rem)] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white">
            <div className="bg-[var(--c1)] px-5 py-4 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white/80">
                    {resolvedCompanyName} — hulp
                  </p>
                  <p className="text-lg font-bold leading-tight">Waarmee kunnen we helpen?</p>
                  <p className="text-xs text-white/80 mt-1">Reactie meestal binnen 1 uur (ma–vr)</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="rounded-full bg-white/15 hover:bg-white/25 transition p-2"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5">
              {chatStatus === "success" ? (
                <div className="py-6 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="mt-4 text-lg font-bold text-slate-900">Bericht ontvangen</p>
                  <p className="mt-2 text-sm text-slate-600">
                    We reageren zo snel mogelijk. Bij spoed: bel direct.
                  </p>
                  <div className="mt-5 flex gap-3 justify-center">
                    <Button variant="outline" as="a" href={`tel:${COMPANY_PHONE_TEL}`} className="text-sm">
                      <Phone className="w-4 h-4 mr-2" /> Bel
                    </Button>
                    <Button variant="outline" className="text-sm" onClick={() => setChatStatus("idle")}>
                      Nieuw bericht
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {resolvedConfig.services.slice(0, 5).map((s) => (
                        <button
                          key={s.title}
                          type="button"
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
                        >
                          {s.title}
                        </button>
                      )
                    )}
                  </div>

                  <form onSubmit={handleChatSubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-600">Naam</label>
                        <input
                          required
                          type="text"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition text-sm"
                          placeholder="Uw naam"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-600">Postcode</label>
                        <input
                          required
                          type="text"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition text-sm"
                          placeholder="3039 AA"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600">Telefoon</label>
                      <input
                        required
                        type="tel"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition text-sm"
                        placeholder="06 12345678"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600">Bericht</label>
                      <textarea
                        required
                        rows={3}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[var(--c1)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--c1)_25%,transparent)] outline-none transition text-sm resize-none"
                        placeholder="Pech of ophaalrit? Locatie en kenteken vermelden."
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <a
                          href={`mailto:${COMPANY_EMAIL}`}
                          className="inline-flex items-center gap-1 hover:text-slate-700"
                        >
                          <Mail className="w-3.5 h-3.5" /> E-mail
                        </a>
                        <a
                          href={`tel:${COMPANY_PHONE_TEL}`}
                          className="inline-flex items-center gap-1 hover:text-slate-700"
                        >
                          <Phone className="w-3.5 h-3.5" /> Bellen
                        </a>
                      </div>

                      <Button type="submit" disabled={chatStatus === "submitting"} className="text-sm">
                        {chatStatus === "submitting" ? (
                          "Verzenden..."
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" /> Versturen
                          </>
                        )}
                      </Button>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Dit formulier is een aanvraag — geen live chat vereist.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        )}

        {!chatOpen && (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="rounded-full shadow-2xl bg-[var(--c1)] hover:opacity-90 transition text-white px-4 py-3 flex items-center gap-2"
            aria-label="Open chat"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="font-semibold text-sm">Chat</span>
          </button>
        )}
      </div>
    </div>
  );
}
