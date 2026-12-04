import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function BrandLogo({
  href = "/",
  variant = "full",
  theme = "dark",
  className = "",
  size = "nav",
  priority = false,
}) {
  const isMark = variant === "mark";
  const src = isMark
    ? theme === "light"
      ? siteConfig.logo.markLight
      : siteConfig.logo.mark
    : theme === "light"
    ? siteConfig.logo.light
    : siteConfig.logo.dark;

  const width = isMark ? siteConfig.logo.markWidth : siteConfig.logo.width;
  const height = isMark ? siteConfig.logo.markHeight : siteConfig.logo.height;

  const sizeClass = isMark
    ? "h-8 w-auto"
    : size === "footer"
    ? "h-9 sm:h-11 w-auto"
    : "h-7 sm:h-9 w-auto max-w-[130px] sm:max-w-none";

  const img = (
    <Image
      src={src}
      alt={siteConfig.logo.alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      style={{ width: "auto" }}
      className={`${sizeClass} object-contain select-none`}
    />
  );

  if (!href) {
    return <div className={`inline-flex items-center shrink-0 ${className}`}>{img}</div>;
  }

  return (
    <Link
      href={href}
      aria-label={`${siteConfig.companyName} Home`}
      className={`inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 rounded ${className}`}
    >
      {img}
    </Link>
  );
}
