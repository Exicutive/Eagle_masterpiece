import Link from "next/link";

import { SiteNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-light-grey/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <Container className="flex min-h-18 items-center justify-between gap-6">
        <Link
          aria-label="Eagle Masterpiece Limited home"
          className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          href="/"
        >
          <span aria-hidden="true" className="grid size-9 place-items-center bg-brand-navy font-display text-xl text-brand-gold transition group-hover:bg-brand-secondary-navy">
            E
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold uppercase tracking-[0.1em] text-brand-navy sm:text-base">
              Eagle Masterpiece
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-body">
              Limited
            </span>
          </span>
        </Link>
        <SiteNavigation />
      </Container>
    </header>
  );
}
