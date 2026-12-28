import Link from "next/link";

import { SiteNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 shadow-[0_8px_32px_rgba(16,36,58,0.06)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/65">
      <Container className="flex min-h-20 items-center justify-between gap-6">
        <Link
          aria-label="Eagle Masterpiece Limited home"
          className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          href="/"
        >
          <span aria-hidden="true" className="grid size-11 place-items-center rounded-full border border-brand-gold/30 bg-brand-navy font-display text-xl text-brand-gold shadow-[0_8px_24px_rgba(16,36,58,0.16)] transition duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand-secondary-navy">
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
