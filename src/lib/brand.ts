export type SearchParamsRecord = Record<string, string | string[] | undefined>;

const HEX_COLOR_REGEX = /^#[0-9A-F]{6}$/i;

function first(v: string | string[] | undefined) {
  if (Array.isArray(v)) return v[0] ?? "";
  return v ?? "";
}

function safeHex(v: string, fallback: string) {
  return HEX_COLOR_REGEX.test(v) ? v : fallback;
}

function safeLogoUrl(v: string) {
  const raw = v.trim();
  if (!raw) return undefined;
  if (raw.startsWith("/")) return raw;
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  return undefined;
}

export type BrandState = {
  niche: string;
  companyName?: string;
  location?: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl?: string;
  /** Query string without leading '?' (includes `ni` if niche known) */
  brandQuery: string;
};

export function parseBrand(sp: SearchParamsRecord, opts?: { fallbackNiche?: string }): BrandState {
  const fallbackNiche = opts?.fallbackNiche ?? "roadfix";
  const niche = first(sp.ni).trim() || fallbackNiche;

  const companyName = first(sp.n).trim() || undefined;
  const location = first(sp.l).trim() || undefined;
  const primaryColor = safeHex(first(sp.c1).trim(), "#007ABF");
  const secondaryColor = safeHex(first(sp.c2).trim(), "#003961");
  const logoUrl = safeLogoUrl(first(sp.logo));

  const qs = new URLSearchParams();
  if (niche) qs.set("ni", niche);
  if (companyName) qs.set("n", companyName);
  if (location) qs.set("l", location);
  if (primaryColor) qs.set("c1", primaryColor);
  if (secondaryColor) qs.set("c2", secondaryColor);
  if (logoUrl) qs.set("logo", logoUrl);

  return {
    niche,
    companyName,
    location,
    primaryColor,
    secondaryColor,
    logoUrl,
    brandQuery: qs.toString(),
  };
}

export function withBrandQuery(href: string, brandQuery: string) {
  const q = brandQuery.trim();
  if (!q) return href;
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  if (href.startsWith("#")) return href;

  const [beforeHash, hash] = href.split("#", 2);
  const sep = beforeHash.includes("?") ? "&" : "?";
  return `${beforeHash}${sep}${q}${hash ? `#${hash}` : ""}`;
}

