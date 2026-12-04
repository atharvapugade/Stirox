"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/data/services";
import { BrandLogo } from "@/components/ui/BrandLogo";

const MEGA_COLUMNS = [
  {
    heading: "Core Engineering",
    slugs: [
      "custom-software-development",
      "web-development",
      "web-application-development",
      "mobile-app-development",
      "api-development",
    ],
  },
  {
    heading: "Enterprise & Intelligence",
    slugs: [
      "ai-ml-solutions",
      "business-automation",
      "erp-crm-development",
      "data-analytics",
      "ecommerce-development",
    ],
  },
  {
    heading: "Cloud, Design & Advisory",
    slugs: [
      "cloud-solutions",
      "ui-ux-design",
      "it-consulting",
      "digital-marketing",
      "software-maintenance-support",
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMegaEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 140);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-white/95 backdrop-blur-xl border-b border-line shadow-[0_4px_20px_rgba(11,14,20,0.05)]"
          : "bg-white/85 backdrop-blur-md border-b border-line/70"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-[72px] items-center justify-between gap-2 sm:gap-4">
          <BrandLogo priority size="nav" theme="dark" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                        isActive
                          ? "text-ink font-semibold"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <button
                        type="button"
                        aria-label="Toggle Services Menu"
                        aria-expanded={megaOpen}
                        onClick={(e) => {
                          e.preventDefault();
                          setMegaOpen((prev) => !prev);
                        }}
                        className="p-0.5 text-muted hover:text-ink transition-transform"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            megaOpen ? "rotate-180 text-ink" : ""
                          }`}
                        />
                      </button>
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors relative ${
                    isActive
                      ? "text-ink font-semibold"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] bg-ink" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-[13px] font-semibold text-white transition-all hover:bg-ink/90 hover:shadow-[0_6px_18px_rgba(11,14,20,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-line bg-alabaster text-ink hover:border-ink/30 transition-colors"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop 3-Column Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
            className="hidden lg:block absolute top-full inset-x-0 bg-white/98 backdrop-blur-2xl border-b border-line shadow-[0_24px_60px_rgba(11,14,20,0.1)]"
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8">
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 pr-6 border-r border-line flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-subtle">
                      Capabilities
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink tracking-tight">
                      Full-Lifecycle Software Engineering
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">
                      Custom platforms, applied AI, cloud infrastructure, and
                      digital product design.
                    </p>
                  </div>

                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink hover:text-accent transition-colors"
                  >
                    <span>View All 15 Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-3 gap-8">
                  {MEGA_COLUMNS.map((col) => (
                    <div key={col.heading}>
                      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-subtle pb-3 mb-3 border-b border-line">
                        {col.heading}
                      </p>
                      <ul className="space-y-1">
                        {col.slugs.map((slug) => {
                          const service = services.find((s) => s.slug === slug);
                          if (!service) return null;
                          return (
                            <li key={slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                className="group flex items-center justify-between py-2 text-sm text-muted hover:text-ink transition-colors"
                              >
                                <span>{service.title}</span>
                                <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-accent" />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Viewport Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden fixed inset-x-0 top-16 h-[calc(100dvh-64px)] bg-white z-40 overflow-y-auto border-t border-line"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-7xl px-4 py-5 flex flex-col justify-between min-h-full"
            >
              <div className="space-y-1">
                {siteConfig.navLinks.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  if (item.hasMegaMenu) {
                    return (
                      <div key={item.href} className="border-b border-line">
                        <div className="flex items-center justify-between min-h-[48px]">
                          <Link
                            href={item.href}
                            className={`flex-1 py-3 text-base font-medium ${
                              isActive ? "text-ink font-semibold" : "text-ink/85"
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen((prev) => !prev)
                            }
                            aria-label="Expand services"
                            aria-expanded={mobileServicesOpen}
                            className="h-10 w-10 flex items-center justify-center rounded-lg text-muted hover:text-ink hover:bg-alabaster"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180 text-ink" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden pb-3"
                            >
                              <div className="grid grid-cols-1 gap-1 pl-3 border-l-2 border-line ml-1">
                                {services.map((service) => (
                                  <Link
                                    key={service.slug}
                                    href={`/services/${service.slug}`}
                                    className="min-h-[40px] flex items-center text-sm text-muted hover:text-ink py-1.5 px-2.5 rounded-lg hover:bg-alabaster"
                                  >
                                    {service.title}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`min-h-[48px] flex items-center justify-between border-b border-line text-base font-medium transition-colors ${
                        isActive ? "text-ink font-semibold" : "text-ink/85"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-6 pb-4 space-y-3">
                <Link
                  href="/contact"
                  className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-ink/90 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <p className="text-center text-xs text-subtle">
                  {siteConfig.companyName}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
