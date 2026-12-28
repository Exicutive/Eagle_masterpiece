"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { primaryNavigation } from "@/constants/navigation";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {primaryNavigation.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative px-1 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-gold after:transition-transform after:duration-300",
              active
                ? "text-brand-navy after:scale-x-100"
                : "text-brand-body hover:text-brand-navy hover:after:scale-x-100",
            )}
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function SiteNavigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
        <NavigationLinks />
        <Link className={buttonClassName("primary", "ml-2 min-h-10 px-4 py-2")} href="/contact">
          Make an enquiry
        </Link>
      </nav>

      <button
        aria-controls="mobile-primary-navigation"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex min-h-11 min-w-11 items-center justify-center text-brand-navy transition hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold lg:hidden"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {open ? <X aria-hidden="true" size={25} /> : <Menu aria-hidden="true" size={25} />}
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="absolute inset-x-0 top-full border-y border-brand-light-grey bg-white shadow-lg lg:hidden"
            exit={{ height: 0, opacity: 0 }}
            id="mobile-primary-navigation"
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <nav aria-label="Mobile primary navigation" className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-8">
              <NavigationLinks onNavigate={() => setOpen(false)} />
              <Link
                className={buttonClassName("primary", "mt-5 w-full")}
                href="/contact"
                onClick={() => setOpen(false)}
              >
                Make an enquiry
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
