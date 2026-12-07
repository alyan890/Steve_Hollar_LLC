"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";
import { AREAS } from "@/lib/areas";

type Item = { href: string; label: string };
type Menu = { label: string; href: string; items?: Item[]; columns?: number };

// Top-level menu. Services, Areas and Company open dropdowns; "Home" is the logo.
const MENU: Menu[] = [
  {
    label: "Services",
    href: "/services",
    columns: 2,
    items: [...SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.name })), { href: "/services", label: "All services →" }],
  },
  {
    label: "Areas",
    href: "/service-areas",
    columns: 2,
    items: [
      ...CITIES.map((c) => ({ href: `/concrete-contractor/${c.slug}`, label: `${c.name}, FL` })),
      ...AREAS.map((a) => ({ href: `/service-areas/${a.slug}`, label: a.name })),
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  {
    label: "Company",
    href: "/about",
    items: [
      { href: "/about", label: "About Us" },
      { href: "/blog", label: "Concrete Tips (Blog)" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [hover, setHover] = useState<string | null>(null); // desktop dropdown
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAll = () => {
    setOpen(false);
    setHover(null);
    setMobileSection(null);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-charcoal/95 backdrop-blur-sm py-2 shadow-[0_2px_0_0_var(--safety-green)]" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between gap-6">
        <Link href="/" onClick={closeAll} className="flex items-center gap-3 shrink-0" aria-label="Steve Hollar Concrete home">
          <img
            src="/optimized/logo-nav.webp"
            alt="Steve Hollar Concrete logo"
            width={146}
            height={80}
            fetchPriority="high"
            className={`w-auto shrink-0 transition-all ${scrolled ? "h-14" : "h-16"}`}
          />
          <span className="hidden xl:block font-display text-xl leading-none tracking-wide text-off-white whitespace-nowrap">
            STEVE HOLLAR <span className="text-safety-green">CONCRETE</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 font-mono text-sm uppercase tracking-wider" onMouseLeave={() => setHover(null)}>
          {MENU.map((m) =>
            m.items ? (
              <div key={m.label} className="relative" onMouseEnter={() => setHover(m.label)}>
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-off-white/90 hover:text-safety-green transition-colors py-2"
                  aria-expanded={hover === m.label}
                  aria-haspopup="true"
                  onClick={() => setHover(hover === m.label ? null : m.label)}
                >
                  {m.label} <Chevron open={hover === m.label} />
                </button>
                <AnimatePresence>
                  {hover === m.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3"
                    >
                      <ul
                        className={`bg-charcoal border border-concrete/20 border-t-2 border-t-safety-green shadow-2xl p-3 grid gap-x-6 ${
                          m.columns === 2 ? "grid-cols-2 w-[30rem]" : "grid-cols-1 w-60"
                        }`}
                      >
                        {m.items.map((it) => (
                          <li key={it.href + it.label}>
                            <Link
                              href={it.href}
                              onClick={closeAll}
                              className="block px-3 py-2 normal-case tracking-normal font-body text-[0.95rem] text-off-white/90 hover:text-safety-green hover:bg-charcoal-soft"
                            >
                              {it.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={m.label} href={m.href} onMouseEnter={() => setHover(null)} className="text-off-white/90 hover:text-safety-green transition-colors py-2">
                {m.label}
              </Link>
            ),
          )}
          <a
            href="tel:321-229-1012"
            className="bg-safety-green text-caution-black px-4 py-2 font-mono font-bold text-sm whitespace-nowrap hover:bg-steel-blue-bright hover:text-off-white transition-colors"
          >
            321-229-1012
          </a>
        </nav>

        <div className="lg:hidden flex items-center gap-3">
          <a href="tel:321-229-1012" className="bg-safety-green text-caution-black px-3 py-2 font-mono font-bold text-xs whitespace-nowrap">
            CALL NOW
          </a>
          <button className="text-off-white flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            <span className={`block w-7 h-0.5 bg-off-white transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-7 h-0.5 bg-off-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-7 h-0.5 bg-off-white transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-y-auto max-h-[80vh] bg-charcoal border-t border-concrete/20 mt-3"
          >
            <div className="flex flex-col px-6 py-4 font-mono uppercase text-sm">
              <Link href="/" onClick={closeAll} className="py-3 border-b border-concrete/10 text-off-white/90">Home</Link>
              {MENU.map((m) =>
                m.items ? (
                  <div key={m.label} className="border-b border-concrete/10">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-3 text-off-white/90 uppercase"
                      aria-expanded={mobileSection === m.label}
                      onClick={() => setMobileSection(mobileSection === m.label ? null : m.label)}
                    >
                      {m.label} <Chevron open={mobileSection === m.label} />
                    </button>
                    {mobileSection === m.label && (
                      <ul className="pb-3 pl-3 grid grid-cols-1 sm:grid-cols-2">
                        {m.items.map((it) => (
                          <li key={it.href + it.label}>
                            <Link href={it.href} onClick={closeAll} className="block py-2 normal-case tracking-normal font-body text-off-white/80 hover:text-safety-green">
                              {it.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link key={m.label} href={m.href} onClick={closeAll} className="py-3 border-b border-concrete/10 text-off-white/90">
                    {m.label}
                  </Link>
                ),
              )}
              <a href="tel:321-229-1012" className="pt-4 text-safety-green font-bold">Call 321-229-1012</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
