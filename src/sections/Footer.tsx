import React from "react";
import { Clock, MapPin, Phone, Mail } from "lucide-react";

import { Logo } from "../components/Logo";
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
                className="h-5 sm:h-6"
              />
            </div>
            <p className="text-sm leading-relaxed mb-4 text-slate-600">
              Specialisten in slijtage oplossingen.
            </p>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4">Slijtage oplossingen</h4>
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
                <MapPin className="w-4 h-4" /> Meppel
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> 0522 251 941
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> info@revamo.nl
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> KvK: 04080846
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-4">Accreditaties</h4>
            <div className="flex gap-4">
              {["ISO 9001", "VCA"].map((label) => (
                <div
                  key={label}
                  className="w-12 h-12 bg-slate-50 border border-slate-200 rounded flex items-center justify-center text-[10px] font-extrabold text-slate-700"
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>© 2026 Revamo. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900">
              Lees ons impressum
            </a>
            <a href="tel:0522251941" className="hover:text-slate-900">
              0522 251 941
            </a>
            <a href="mailto:info@revamo.nl" className="hover:text-slate-900">
              info@revamo.nl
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
