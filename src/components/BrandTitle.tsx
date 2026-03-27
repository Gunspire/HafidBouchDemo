"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { getNicheConfig } from "../lib/niches";

const RESERVED_TOP_LEVEL_ROUTES = new Set([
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
  "builder",
]);

function titleCaseFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function BrandTitle() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    if (pathname.startsWith("/builder")) return;

    const segments = pathname.split("/").filter(Boolean);
    const nicheFromPath = segments.length >= 1 && !RESERVED_TOP_LEVEL_ROUTES.has(segments[0]) ? segments[0] : "";
    const niche = nicheFromPath || searchParams.get("ni")?.trim() || "roadfix";

    const config = getNicheConfig(niche);
    const companyName = searchParams.get("n")?.trim() || config.companyName;
    const place = searchParams.get("l")?.trim() || "Rotterdam";

    // Prefer trade wording for known niches; fall back to humanised slug.
    const nicheLabel =
      niche === "roofer" ||
      niche === "plumber" ||
      niche === "electrician" ||
      niche === "construction" ||
      niche === "window-cleaners" ||
      niche === "gutter-cleaners" ||
      niche === "roofcleaning" ||
      niche === "roof-cleaning" ||
      niche === "roadfix"
        ? config.tradePlural
        : titleCaseFromSlug(niche);

    document.title = `${companyName} - ${nicheLabel} in ${place}`;
  }, [pathname, searchParams]);

  return null;
}

