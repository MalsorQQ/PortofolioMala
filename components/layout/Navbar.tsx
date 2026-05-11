"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type NavbarProps = {
  name: string;
  navItems: readonly NavItem[];
};

export function Navbar({ name, navItems }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sectionElements = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-45% 0px -40% 0px",
        threshold: 0.1
      }
    );

    sectionElements.forEach((section) => section && observer.observe(section));

    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#home" onClick={() => setMobileOpen(false)}>
          <span className="navbar__brand-mark">MQ</span>
          <span className="navbar__brand-copy">
            <strong>{name}</strong>
            <small>Frontend Portfolio</small>
          </span>
        </a>

        <nav aria-label="Primary" className="navbar__links">
          {navItems.map((item) => {
            const targetId = item.href.slice(1);

            return (
              <a
                key={item.href}
                className={cn(
                  "navbar__link",
                  activeSection === targetId && "navbar__link--active"
                )}
                href={item.href}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <Button className="navbar__cta" href="#contact" size="sm">
            Contact Me
          </Button>
          <button
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="navbar__toggle"
            onClick={() => setMobileOpen((open) => !open)}
            type="button"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="navbar__mobile"
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            id="mobile-menu"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <div className="container navbar__mobile-inner">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  className="navbar__mobile-link"
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button href="#contact" onClick={() => setMobileOpen(false)}>
                Let&apos;s Work Together
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
