"use client";

import * as React from "react";

export type NicheImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "onError"
> & {
  niche: string;
  /** Filename only, e.g. "logo.svg" or "hero-1.webp" */
  src: string;
  alt: string;
  onError?: React.ImgHTMLAttributes<HTMLImageElement>["onError"];
};

export function NicheImage({ niche, src, alt, onError, ...imgProps }: NicheImageProps) {
  const safeNiche = niche?.trim() ? niche.trim() : "roofer";
  const primarySrc = `/${src}`;
  const fallbackSrc = `/${src}`;

  const [currentSrc, setCurrentSrc] = React.useState(primarySrc);

  React.useEffect(() => {
    setCurrentSrc(primarySrc);
  }, [primarySrc]);

  return (
    <img
      {...imgProps}
      src={currentSrc}
      alt={alt}
      onError={(e) => {
        onError?.(e);
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
      }}
    />
  );
}

