import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";

type PageHeroProps = {
  breadcrumb: string;
  children?: ReactNode;
  description: string;
  eyebrow?: string;
  title: string;
};

export function PageHero({ breadcrumb, children, description, eyebrow, title }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-off-white">
      <div aria-hidden="true" className="absolute right-[-6rem] top-[-8rem] size-96 rounded-full bg-brand-gold/10 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-[-8rem] left-[20%] size-72 rounded-full bg-brand-navy/5 blur-3xl" />
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="absolute right-[-4rem] top-[-3rem] size-48 rotate-12 border border-brand-gold/40 sm:size-64" />
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: breadcrumb }]} />
        <div className="glass-panel relative mt-12 max-w-4xl rounded-[1.75rem] px-6 py-8 reveal-up sm:px-10 sm:py-10">
          {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{eyebrow}</p> : null}
          <h1 className="mt-4 font-display text-4xl leading-tight text-brand-dark sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-brand-body sm:text-lg">{description}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
