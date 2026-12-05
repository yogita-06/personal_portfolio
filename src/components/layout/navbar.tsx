"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { siteConfig } from "@/config/site";
import PillNav, { type PillNavItem } from "@/components/react-bits/PillNav";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useTheme } from "@/components/providers/theme-provider";
import { cn } from "@/lib/utils";
import { useReducedMotionPreference } from "@/hooks/use-viewport-capability";

export function Navbar() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("/#home");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const mobileDrawerRef = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPreference();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section on homepage via IntersectionObserver
  React.useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["home", "services", "projects", "solutions", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`/#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-38% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Escape key closes mobile staggered menu
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Staggered GSAP entrance for mobile drawer links (inspired by React Bits StaggeredMenu)
  React.useEffect(() => {
    if (!mobileOpen || reducedMotion || !mobileDrawerRef.current) return;
    const items = mobileDrawerRef.current.querySelectorAll("[data-stagger-item]");
    gsap.fromTo(
      items,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.36, stagger: 0.055, ease: "power3.out" }
    );
  }, [mobileOpen, reducedMotion]);

  const pillItems: PillNavItem[] = React.useMemo(
    () =>
      siteConfig.navItems.map((item) => ({
        label: item.label,
        href: item.href,
      })),
    []
  );

  const activeHref =
    pathname === "/"
      ? activeSection
      : pathname.startsWith("/services")
      ? "/#services"
      : pathname.startsWith("/projects")
      ? "/#projects"
      : "/#home";

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
      <div
        className={cn(
          "mx-auto flex max-w-[1440px] items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300",
          scrolled
            ? "border border-slate-200/80 bg-white/85 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#0A0B12]/80 dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]"
            : "border border-transparent bg-transparent"
        )}
      >
        {/* Left: Personal Monogram & Brand */}
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67E8F9]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#6D28D9] font-display text-sm font-bold tracking-tight text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.75)] transition-transform group-hover:scale-105 dark:bg-gradient-to-br dark:from-[#8B5CF6]/30 dark:via-[#6366F1]/20 dark:to-[#67E8F9]/15">
            YJ
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F5F5F7] sm:text-base">
              {siteConfig.name}
            </span>
            <span className="font-mono-tech text-[10px] text-[#A1A1AA]">
              AI &amp; Automation Studio
            </span>
          </div>
        </Link>

        {/* Center: Floating React Bits PillNav (Desktop) */}
        <div className="hidden lg:flex">
          <PillNav
            items={pillItems}
            activeHref={activeHref}
            linkComponent={Link}
            theme={theme}
            layout="joined"
            size="md"
            surface={scrolled ? "none" : "glass"}
            itemStyle="pill"
            hoverEffect="glide"
            indicator="dot"
            collapse="never"
            intro={false}
            ariaLabel="Primary navigation"
          />
        </div>

        {/* Right: Theme Toggle, Book a Call CTA (Desktop) & Mobile Staggered Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden h-10 items-center gap-2 rounded-xl border border-white/[0.14] bg-[#6D28D9] px-4 text-sm font-semibold text-white shadow-[0_0_26px_-6px_rgba(139,92,246,0.75)] transition-all hover:bg-[#5B21B6] lg:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
            Book a Call
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-staggered-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-[#11121B]/90 text-[#F5F5F7] backdrop-blur-md transition-colors hover:border-[#8B5CF6]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Staggered Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-staggered-menu"
          ref={mobileDrawerRef}
          className="glass-panel mx-auto mt-3 max-w-[1440px] rounded-2xl p-5 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {siteConfig.navItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                data-stagger-item
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium text-[#F5F5F7] transition-colors hover:bg-white/[0.06]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-xs text-[#8B5CF6]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div
            data-stagger-item
            className="mt-4 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4"
          >
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-4 py-3 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
              Book a Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {siteConfig.contactLinks.booking.href && (
              <a
                href={siteConfig.contactLinks.booking.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#0A0B12] px-4 py-2.5 text-xs font-medium text-[#67E8F9]"
              >
                Schedule directly on Calendly
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
