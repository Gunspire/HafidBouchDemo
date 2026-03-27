import React from "react";
import { Clock, MapPin, Phone, Mail } from "lucide-react";

import { Logo } from "../components/Logo";
import {
  COMPANY_ADDRESS_LINE,
  COMPANY_EMAIL,
  COMPANY_KVK,
  COMPANY_NAME,
  COMPANY_PHONE_DISPLAY,
  COMPANY_PHONE_TEL,
  COMPANY_VESTIGINGSNUMMER,
} from "../lib/company";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function Footer({
  niche = "roofer",
  config,
  companyName,
  logoUrl,
  brandQuery,
}: {
  niche?: string;
  config?: NicheConfig;
  companyName?: string;
  logoUrl?: string;
  brandQuery?: string;
}) {
  const resolvedConfig = config ?? getNicheConfig(niche);
  const resolvedCompanyName = companyName?.trim() ? companyName.trim() : resolvedConfig.companyName;
  const withBrand = (href: string) => {
    const q = brandQuery?.trim();
    if (!q) return href;
    if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
    const [beforeHash, hash] = href.split("#", 2);
    const sep = beforeHash.includes("?") ? "&" : "?";
    return `${beforeHash}${sep}${q}${hash ? `#${hash}` : ""}`;
  };
  return (
    <footer className="bg-white text-slate-700 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Logo
                niche={niche}
                logoUrl={logoUrl}
                variant="default"
                className="h-14 w-auto sm:h-[4.25rem] md:h-[4.5rem]"
              />
            </div>
            <p className="text-sm leading-relaxed mb-4 text-slate-600">
              Pechhulp tegen vast tarief en voertuigtransport na verkoop — snel, transparant en landelijk.
            </p>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4">Diensten</h4>
            <ul className="space-y-2 text-sm">
              {resolvedConfig.services.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a
                    href={s.href ?? "#contact"}
                    className="text-slate-700 hover:text-[var(--c1)] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" /> {COMPANY_ADDRESS_LINE}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> {COMPANY_PHONE_DISPLAY}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> {COMPANY_EMAIL}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" />
                <span>
                  KvK {COMPANY_KVK} · vest. {COMPANY_VESTIGINGSNUMMER}
                  <br />
                  BV · 28 medewerkers
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4">Bereikbaarheid</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              24/7 beschikbaar voor spoeddiensten. Kantoor ma–vr 09:00–17:00.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. Alle rechten voorbehouden.</p>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="hover:text-slate-900">
              Impressum
            </a>
            <a href={`tel:${COMPANY_PHONE_TEL}`} className="hover:text-slate-900">
              {COMPANY_PHONE_DISPLAY}
            </a>
            <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-slate-900">
              {COMPANY_EMAIL}
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Adres & contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
