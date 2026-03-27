"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, Menu, Phone, Star, X } from "lucide-react";

import { Button } from "../components/Button";
import { Logo } from "../components/Logo";
import { getNicheConfig } from "../lib/niches";
import { withBrandQuery } from "../lib/brand";

function safeLogoUrl(raw: string | null) {
  const v = (raw ?? "").trim();
  if (!v) return undefined;
  if (v.startsWith("/")) return v;
  if (v.startsWith("http://") || v.startsWith("https://")) return v;
  return undefined;
}

export function Header() {
  const pathname = usePathname();
  if (pathname.startsWith("/builder")) return null;
  const searchParams = useSearchParams();
  const logoUrl = safeLogoUrl(searchParams.get("logo"));
  const segments = React.useMemo(() => pathname.split("/").filter(Boolean), [pathname]);

  // Avoid treating existing top-level routes as "niches" until they’re migrated under /[niche]/...
  const reservedTopLevelRoutes = React.useMemo(
    () =>
      new Set([
        "projects",
        "reviews",
        "review",
        "quote",
        "quote-preview",
        "missed-call-text-back",
        "leads-to-app",
        "seo-content",
        "new-roof-installations",
        "roof-repairs",
        "flat-roofing",
        "chimney-work",
        "emergency-call-outs",
        "fascias-soffits",
      ]),
    []
  );

  const isNicheRoute = segments.length >= 1 && !reservedTopLevelRoutes.has(segments[0]);
  const nicheFromPath = isNicheRoute ? segments[0] : undefined;
  const nicheFromQuery = searchParams.get("ni")?.trim() || undefined;
  const effectiveNiche = (nicheFromPath || nicheFromQuery || "roofer").toLowerCase();
  const niche = effectiveNiche;

  const onHome = Boolean(nicheFromPath) && segments.length === 1;
  const homeBaseHref = `/${effectiveNiche}`;
  const config = React.useMemo(() => getNicheConfig(effectiveNiche), [effectiveNiche]);
  const companyName = searchParams.get("n")?.trim() || config.companyName;

  const brandQuery = React.useMemo(() => {
    const qs = new URLSearchParams(searchParams.toString());
    // Ensure niche travels across subpages and the logo always returns to the correct niche home.
    if (!qs.get("ni")) qs.set("ni", effectiveNiche);
    return qs.toString();
  }, [effectiveNiche, searchParams]);

  const branded = React.useCallback((href: string) => withBrandQuery(href, brandQuery), [brandQuery]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isServicesOpen, setIsServicesOpen] = React.useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = React.useState(false);
  const servicesRef = React.useRef<HTMLDivElement | null>(null);
  const featuresRef = React.useRef<HTMLDivElement | null>(null);
  const closeTimerFeaturesRef = React.useRef<number | null>(null);
  const closeTimerServicesRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const onDocMouseDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (featuresRef.current && !featuresRef.current.contains(target)) setIsFeaturesOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(target)) setIsServicesOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFeaturesOpen(false);
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const openServices = () => {
    if (closeTimerServicesRef.current) {
      window.clearTimeout(closeTimerServicesRef.current);
      closeTimerServicesRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const closeServicesSoon = () => {
    if (closeTimerServicesRef.current) window.clearTimeout(closeTimerServicesRef.current);
    closeTimerServicesRef.current = window.setTimeout(() => setIsServicesOpen(false), 180);
  };

  const openFeatures = () => {
    if (closeTimerFeaturesRef.current) {
      window.clearTimeout(closeTimerFeaturesRef.current);
      closeTimerFeaturesRef.current = null;
    }
    setIsFeaturesOpen(true);
  };

  const closeFeaturesSoon = () => {
    if (closeTimerFeaturesRef.current) window.clearTimeout(closeTimerFeaturesRef.current);
    closeTimerFeaturesRef.current = window.setTimeout(() => setIsFeaturesOpen(false), 180);
  };

  const mainNavItems = [
    { label: "Projecten", href: branded("/projects") },
    { label: "Reviews", href: branded("/reviews") },
  ];

  const servicesItems = [
    {
      label: "Vlamspuiten",
      href: branded("/vlamspuiten"),
      desc: "Thermisch spuiten met metalen en legeringen",
    },
    {
      label: "Lasercladden",
      href: branded("/lasercladden"),
      desc: "Laser Metal Deposition (LMD) voor het versmelten en mengen",
    },
    {
      label: "Bewerkingen",
      href: branded("/bewerkingen"),
      desc: "Machinale bewerkingen met een geavanceerd machinepark",
    },
  ];

  const featureItems = [
    { label: "Offerte Module", href: branded("/quote"), desc: "Genereer een offerte samenvatting (PDF)" },
    { label: "Laat een Review achter", href: branded("/review"), desc: "Op sterren gebaseerde review flow" },
    { label: "Gemiste oproep SMS", href: branded("/missed-call-text-back"), desc: "Automatische SMS follow-up demo" },
    { label: "Leads naar App", href: branded("/leads-to-app"), desc: "Formulieren direct naar je telefoon" },
    { label: "SEO + Content", href: branded("/seo-content"), desc: "Scoor hoger in Google" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <Link href={branded(homeBaseHref)} className="flex items-center">
              <Logo niche={niche} logoUrl={logoUrl} className="h-5 sm:h-6" />
              <span className="sr-only">{companyName}</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={closeServicesSoon}
            >
              <button
                type="button"
                onClick={() => (isServicesOpen ? setIsServicesOpen(false) : openServices())}
                aria-haspopup="menu"
                aria-expanded={isServicesOpen}
                className="inline-flex items-center gap-2 text-slate-600 hover:text-[var(--c1)] font-medium transition-colors"
              >
                Diensten
                <ChevronDown className="w-4 h-4" />
              </button>

              {isServicesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 mt-2 w-[360px] rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden"
                  onMouseEnter={openServices}
                  onMouseLeave={closeServicesSoon}
                >
                  <div className="p-2">
                    {servicesItems.map((it) => (
                      <a
                        key={it.href}
                        href={it.href}
                        role="menuitem"
                        className="block rounded-xl px-4 py-3 hover:bg-slate-50 transition-colors"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        <div className="text-sm font-extrabold text-slate-900">{it.label}</div>
                        <div className="text-xs font-semibold text-slate-500 mt-1">{it.desc}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {mainNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-slate-600 hover:text-[var(--c1)] font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div
              ref={featuresRef}
              className="relative"
              onMouseEnter={openFeatures}
              onMouseLeave={closeFeaturesSoon}
            >
              <button
                type="button"
                onClick={() => (isFeaturesOpen ? setIsFeaturesOpen(false) : openFeatures())}
                aria-haspopup="menu"
                aria-expanded={isFeaturesOpen}
                className="inline-flex items-center gap-2 text-slate-600 hover:text-[var(--c1)] font-medium transition-colors"
              >
                Features
                <ChevronDown className="w-4 h-4" />
              </button>

              {isFeaturesOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-[340px] rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden"
                  onMouseEnter={openFeatures}
                  onMouseLeave={closeFeaturesSoon}
                >
                  <div className="p-2">
                    {featureItems.map((it) => (
                      <a
                        key={it.href}
                        href={it.href}
                        role="menuitem"
                        className="block rounded-xl px-4 py-3 hover:bg-slate-50 transition-colors"
                        onClick={() => setIsFeaturesOpen(false)}
                      >
                        <div className="text-sm font-extrabold text-slate-900">{it.label}</div>
                        <div className="text-xs font-semibold text-slate-500 mt-1">{it.desc}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-xs text-slate-500 font-medium">Vragen?</span>
              <a
                href="tel:0522251941"
                className="flex items-center gap-2 text-lg font-bold text-slate-900 hover:text-[var(--c1)] transition-colors"
              >
                <Phone className="w-5 h-5 text-[var(--c1)]" />
                Bel 0522 251 941
              </a>
            </div>
            <Button as="a" href={onHome ? "#contact" : branded(`${homeBaseHref}#contact`)}>
              Offerte aanvragen
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 absolute w-full shadow-lg">
          <div className="flex flex-col space-y-4">
            {mainNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-lg font-medium text-slate-900 py-2 border-b border-slate-50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}

            <div className="pt-2">
              <div className="text-xs font-extrabold tracking-wider text-slate-500 uppercase mb-2">
                Slijtage oplossingen
              </div>
              <div className="flex flex-col">
                {servicesItems.map((it) => (
                  <a
                    key={it.href}
                    href={it.href}
                    className="text-lg font-medium text-slate-900 py-2 border-b border-slate-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {it.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs font-extrabold tracking-wider text-slate-500 uppercase mb-2">
                Features
              </div>
              <div className="flex flex-col">
                {featureItems.map((it) => (
                  <a
                    key={it.href}
                    href={it.href}
                    className="text-lg font-medium text-slate-900 py-2 border-b border-slate-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {it.label}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="tel:0522251941"
              className="flex items-center gap-2 text-blue-600 font-bold py-2"
            >
              <Phone className="w-5 h-5" /> Vragen? Bel 0522 251 941
            </a>
            <Button as="a" href={onHome ? "#contact" : branded(`${homeBaseHref}#contact`)} className="w-full">
              Offerte aanvragen
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
