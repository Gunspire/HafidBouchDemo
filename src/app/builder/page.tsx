"use client";

import * as React from "react";

const HEX_COLOR_REGEX = /^#[0-9A-F]{6}$/i;

function safeHex(input: string, fallback: string) {
  return HEX_COLOR_REGEX.test(input) ? input : fallback;
}

function toQueryValue(v: string) {
  return encodeURIComponent(v ?? "");
}

export default function BuilderPage() {
  const [niche, setNiche] = React.useState("roofer");
  const [name, setName] = React.useState("");
  const [location, setLocation] = React.useState("");

  // Keep raw inputs editable; only valid values are used in `generateUrl()`.
  const [primaryColor, setPrimaryColor] = React.useState("#2563eb");
  const [secondaryColor, setSecondaryColor] = React.useState("#0f172a");
  const [logoUrl, setLogoUrl] = React.useState("");

  const [toast, setToast] = React.useState<string | null>(null);
  const toastTimerRef = React.useRef<number | null>(null);

  const generateUrl = React.useCallback(() => {
    const n = toQueryValue(name);
    const l = toQueryValue(location);
    const c1 = toQueryValue(safeHex(primaryColor, "#2563eb"));
    const c2 = toQueryValue(safeHex(secondaryColor, "#0f172a"));
    const logo = toQueryValue(logoUrl);

    return `/${encodeURIComponent(niche)}?n=${n}&l=${l}&c1=${c1}&c2=${c2}&logo=${logo}`;
  }, [niche, name, location, primaryColor, secondaryColor, logoUrl]);

  const [iframeSrc, setIframeSrc] = React.useState<string>(() => "/roofer");

  React.useEffect(() => {
    const next = generateUrl();
    const t = window.setTimeout(() => setIframeSrc(next), 500);
    return () => window.clearTimeout(t);
  }, [generateUrl]);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  const copyLink = async () => {
    const relative = generateUrl();
    const full = `${window.location.origin}${relative}`;
    try {
      await navigator.clipboard.writeText(full);
      showToast("Copied demo link to clipboard.");
    } catch {
      // Fallback for older browsers / denied permissions.
      const ta = document.createElement("textarea");
      ta.value = full;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      ta.style.top = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(ok ? "Copied demo link to clipboard." : "Copy failed. Please copy manually.");
    }
  };

  const primaryColorOk = HEX_COLOR_REGEX.test(primaryColor);
  const secondaryColorOk = HEX_COLOR_REGEX.test(secondaryColor);

  return (
    <div className="fixed inset-0 h-screen flex bg-slate-950 text-slate-100">
      <aside className="w-1/3 min-w-[360px] max-w-[520px] border-r border-slate-800/70 bg-slate-950 p-6 overflow-y-auto">
        <div className="mb-6">
          <h1 className="text-xl font-extrabold tracking-tight">Live Link Builder</h1>
          <p className="text-sm text-slate-400 mt-1">
            Adjust settings to generate a stateless demo link.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">Niche</label>
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60"
            >
              <option value="roofer">roofer</option>
              <option value="plumber">plumber</option>
              <option value="electrician">electrician</option>
              <option value="painter">painter</option>
              <option value="construction">construction</option>
              <option value="window-cleaners">window-cleaners</option>
              <option value="gutter-cleaners">gutter-cleaners</option>
              <option value="roofcleaning">roofcleaning</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">Business name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Diamond Plumbing"
                className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. London"
                className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">Primary color</label>
              <input
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                placeholder="#2563eb"
                inputMode="text"
                pattern="^#[0-9A-Fa-f]{6}$"
                className="w-full rounded-xl border px-3 py-2 text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60 bg-slate-900 border-slate-800"
              />
              {!primaryColorOk && (
                <p className="mt-1 text-xs text-amber-300">
                  Must be a valid hex color like <span className="font-mono">#1A2B3C</span>.
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-2">Secondary color</label>
              <input
                value={secondaryColor}
                onChange={(e) => setSecondaryColor(e.target.value)}
                placeholder="#0f172a"
                inputMode="text"
                pattern="^#[0-9A-Fa-f]{6}$"
                className="w-full rounded-xl border px-3 py-2 text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60 bg-slate-900 border-slate-800"
              />
              {!secondaryColorOk && (
                <p className="mt-1 text-xs text-amber-300">
                  Must be a valid hex color like <span className="font-mono">#1A2B3C</span>.
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">Logo URL</label>
            <input
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://.../logo.svg"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/60"
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. This will be URL-encoded automatically.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <button
              type="button"
              onClick={copyLink}
              className="w-full rounded-xl bg-[var(--c1)] hover:opacity-90 active:opacity-80 transition-colors text-white font-bold py-2.5"
            >
              Copy Demo Link
            </button>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <div className="text-xs font-semibold text-slate-400 mb-2">Generated URL</div>
              <div className="text-xs font-mono break-all text-slate-100">{generateUrl()}</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="w-2/3 bg-slate-950">
        <iframe
          src={iframeSrc}
          className="h-full w-full"
          title="Live demo preview"
        />
      </main>

      {toast && (
        <div className="fixed bottom-5 left-5 z-50">
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 shadow-xl backdrop-blur">
            {toast}
          </div>
        </div>
      )}
    </div>
  );
}

