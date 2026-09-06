/* eslint-disable @next/next/no-img-element -- local brand artwork is prerendered for GitHub Pages */

const BASE_PATH = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
const sitePath = (path = "") => `${BASE_PATH}${path.replace(/^\/+/, "")}`;

type BrandLockupProps = {
  locale?: "en" | "fr";
  compact?: boolean;
  className?: string;
};

export function BrandLockup({ locale = "en", compact = false, className = "" }: BrandLockupProps) {
  const artwork = compact ? "images/inventions-primary-wordmark-compact.webp" : "images/inventions-primary-wordmark.webp";
  const dimensions = compact ? { width: 560, height: 281 } : { width: 2120, height: 1062 };

  return (
    <span className={`brand-system-lockup${compact ? " brand-system-lockup-compact" : ""}${className ? ` ${className}` : ""}`} role="img" aria-label={locale === "fr" ? "Logo Inventions A Maze" : "Inventions A Maze logo"}>
      <span className="brand-system-art" aria-hidden="true">
        <img
          src={sitePath(artwork)}
          srcSet={compact ? undefined : `${sitePath("images/inventions-primary-wordmark-640.webp")} 640w, ${sitePath("images/inventions-primary-wordmark-1280.webp")} 1280w, ${sitePath("images/inventions-primary-wordmark.webp")} 2120w`}
          sizes={compact ? undefined : "(max-width: 640px) 320px, (max-width: 1200px) 52vw, 760px"}
          alt=""
          width={dimensions.width}
          height={dimensions.height}
          fetchPriority={compact ? undefined : "high"}
          decoding="async"
        />
      </span>
    </span>
  );
}
