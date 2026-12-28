import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { legalNavigation, primaryNavigation } from "@/constants/navigation";
import { Container } from "@/components/ui/container";

const footerServices = ["Services overview"];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-brand-navy text-white">
      <div aria-hidden="true" className="absolute -left-28 -top-28 size-72 rounded-full bg-brand-gold/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 right-0 size-96 rounded-full bg-white/5 blur-3xl" />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] px-6 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.14)] backdrop-blur-md sm:px-8 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid size-9 place-items-center border border-brand-gold font-display text-xl text-brand-gold">
                E
              </span>
              <span className="text-sm font-bold uppercase tracking-[0.12em]">Eagle Masterpiece Limited</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">
              A consulting, business and social enterprise organisation associated with Lagos, Nigeria.
            </p>
          </div>

          <FooterGroup heading="Explore">
            {primaryNavigation.map((item) => (
              <FooterLink href={item.href} key={item.href}>{item.label}</FooterLink>
            ))}
          </FooterGroup>

          <FooterGroup heading="Services">
            {footerServices.map((service) => (
              <FooterLink href="/services" key={service}>{service}</FooterLink>
            ))}
          </FooterGroup>

          <FooterGroup heading="Connect">
            <Link className="text-sm leading-6 text-slate-300 hover:text-white" href="/contact">Send an enquiry</Link>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
              <ExternalLink aria-hidden="true" size={16} />
              <a className="hover:text-white" href="https://www.linkedin.com/in/olaoluwa-durojaiye-389b2b30" rel="noreferrer" target="_blank">Professional profile</a>
            </div>
          </FooterGroup>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© Eagle Masterpiece Limited. All rights reserved.</p>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNavigation.map((item) => (
              <FooterLink href={item.href} key={item.href}>{item.label}</FooterLink>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}

function FooterGroup({ children, heading }: { children: React.ReactNode; heading: string }) {
  return (
    <div>
      <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">{heading}</h2>
      <div className="mt-4 flex flex-col gap-3">{children}</div>
    </div>
  );
}

function FooterLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link className="w-fit text-sm text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold" href={href}>
      {children}
    </Link>
  );
}
