import React from "react";
import { CheckCircle2, Clock, MapPin, Star } from "lucide-react";

import { Button } from "../components/Button";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { SectionHeading } from "../components/SectionHeading";
import { COMPANY_PHONE_DISPLAY, COMPANY_PHONE_TEL } from "../lib/company";
import { getNicheConfig, type NicheConfig } from "../lib/niches";

export function BeforeAfterSection({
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
  const copy =
    resolvedConfig.id === "plumber"
      ? {
          title: "Leak → Fixed Properly, Clean Finish",
          body:
            "When a leak starts, it gets worse fast. We isolated the issue, replaced failing fittings, pressure‑tested the system, and left everything clean and secure.",
          bullets: [
            "Fast isolation + leak stop",
            "Parts replaced and tested",
            "Advice to prevent repeat issues",
          ],
          metaLoc: "London, UK",
          metaTime: "Same day",
          quote: `“We noticed a leak under the sink and it got worse overnight. ${resolvedCompanyName} came out quickly, fixed it properly, and left the place spotless.”`,
          quoteTag: "Emergency leak repair",
        }
      : resolvedConfig.id === "electrician"
        ? {
            title: "Tripping Circuit → Safe, Certified Fix",
            body:
              "When a circuit trips, it’s usually a safety fault. We diagnosed the issue, repaired it safely, tested the circuit, and explained what caused it.",
            bullets: [
              "Fault finding + safe isolation",
              "Repair completed to standard",
              "Tested and verified",
            ],
            metaLoc: "London, UK",
            metaTime: "Same day",
            quote: `“Our sockets kept tripping the breaker. ${resolvedCompanyName} found the fault quickly and fixed it safely. Really professional.”`,
            quoteTag: "Emergency fault repair",
          }
        : resolvedConfig.id === "window-cleaners"
          ? {
              title: "Dirty Glass → Crystal Clear Finish",
              body:
                "A proper clean is more than a quick wipe. We cleaned the glass inside and out, detailed the frames and sills, and left a streak-free finish that lasts.",
              bullets: [
                "Interior + exterior streak-free clean",
                "Tracks, sills, and frames detailed",
                "Screens and skylights available",
              ],
              metaLoc: "London, UK",
              metaTime: "Same day",
              quote: `“The difference is unreal. ${resolvedCompanyName} were quick, careful, and left everything spotless — no streaks anywhere.”`,
              quoteTag: "Full window clean",
            }
          : resolvedConfig.id === "gutter-cleaners"
            ? {
                title: "Blocked Gutters → Clean Flow Restored",
                body:
                  "Blocked gutters overflow fast. We removed debris, checked downpipes, and restored proper water flow — with a tidy finish.",
                bullets: [
                  "Debris removed from gutters",
                  "Downpipes checked and flushed",
                  "Roofline cleaned up after",
                ],
                metaLoc: "London, UK",
                metaTime: "Same day",
                quote: `“Our gutters were overflowing every time it rained. ${resolvedCompanyName} sorted it quickly and showed us what was blocking the downpipe.”`,
                quoteTag: "Gutter clean + flush",
              }
          : resolvedConfig.id === "roofcleaning"
            ? {
                title: "Mossy Roof → Clean, Treated Finish",
                body:
                  "Heavy moss holds moisture and can cause run-off issues. We cleared the moss safely, cleaned with low pressure, and applied treatment to slow regrowth — leaving a tidy finish.",
                bullets: [
                  "Moss removed safely",
                  "Low-pressure clean (soft wash)",
                  "Treatment applied to slow regrowth",
                ],
                metaLoc: "London, UK",
                metaTime: "Half day",
                quote: `“Our roof was covered in moss. ${resolvedCompanyName} removed it carefully and the difference is huge — everything was left really tidy.”`,
                quoteTag: "Moss removal + treatment",
              }
        : {
            title: "Storm Damage → Fully Weatherproofed",
            body:
              "When a storm hits, water gets in fast. We secured this property the same day, replaced damaged tiles, renewed leadwork, and left the roof fully sealed and looking brand new.",
            bullets: [
              "Emergency make-safe + temporary weather cover",
              "Damaged tile replacement & underfelt repair",
              "Renewed lead flashing + full watertight finish",
            ],
            metaLoc: "Cotswolds, UK",
            metaTime: "48 hours",
            quote: `“We rang after noticing water marks in the loft. ${resolvedCompanyName} came out the same day, made it safe, and had the roof fully repaired within 48 hours.”`,
            quoteTag: "Emergency storm repair",
          };
  return (
    <section className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading subtitle="Transformation">
              {copy.title}
            </SectionHeading>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              {copy.body}
            </p>
            <ul className="space-y-4 mb-8">
              {copy.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-slate-700 font-medium">{b}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[color-mix(in_srgb,var(--c1)_12%,white)] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[var(--c1)]" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Location</p>
                  <p className="text-sm font-bold text-slate-900">{copy.metaLoc}</p>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[color-mix(in_srgb,var(--c1)_12%,white)] flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[var(--c1)]" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Turnaround</p>
                  <p className="text-sm font-bold text-slate-900">{copy.metaTime}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button as="a" href="#contact">
                Neem contact op
              </Button>
              <Button variant="outline" as="a" href={`tel:${COMPANY_PHONE_TEL}`}>
                Bel {COMPANY_PHONE_DISPLAY}
              </Button>
            </div>
          </div>

          <div className="relative">
            <BeforeAfterSlider
              niche={niche}
              beforeImage={resolvedConfig.beforeAfter.before}
              afterImage={resolvedConfig.beforeAfter.after}
            />
            <p className="text-center text-sm text-slate-500 mt-4 italic">
              Drag the slider to see the transformation
            </p>

            <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-500">Completed last week</span>
              </div>
              <p className="text-slate-700 leading-relaxed italic">“{copy.quote}”</p>
              <div className="flex items-center gap-3 mt-5">
                <div className="w-10 h-10 bg-[color-mix(in_srgb,var(--c1)_18%,white)] rounded-full flex items-center justify-center text-[var(--c1)] font-bold">
                  H
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">Helen P.</p>
                  <p className="text-slate-500 text-xs">
                    {copy.metaLoc} • {copy.quoteTag}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
