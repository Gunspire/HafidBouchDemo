 "use client";

import React from "react";

import { cn } from "../lib/cn";

type LogoProps = {
  className?: string;
  alt?: string;
  variant?: "default" | "inverse";
  niche?: string;
  logoUrl?: string;
};

export function Logo({
  className,
  alt = "Company logo",
  variant = "default",
  logoUrl,
}: LogoProps) {
  const [useRemote, setUseRemote] = React.useState(Boolean(logoUrl));

  React.useEffect(() => {
    setUseRemote(Boolean(logoUrl));
  }, [logoUrl]);

  if (useRemote && logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={alt}
        className={cn(
          "h-14 w-auto sm:h-[4.25rem]",
          variant === "inverse" ? "brightness-0 invert" : undefined,
          className
        )}
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setUseRemote(false)}
      />
    );
  }

  return (
    <img
      src="/logo.webp"
      alt={alt}
      className={cn(
        "h-14 w-auto sm:h-[4.25rem]",
        variant === "inverse" ? "brightness-0 invert" : undefined,
        className
      )}
      loading="eager"
      decoding="async"
    />
  );
}


