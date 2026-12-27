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
    <section className="overflow-hidden bg-brand-off-white">
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="absolute right-[-4rem] top-[-3rem] size-48 border border-brand-gold/50 sm:size-64" />
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: breadcrumb }]} />
        <div className="relative mt-12 max-w-3xl">
          {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{eyebrow}</p> : null}
          <h1 className="mt-4 font-display text-4xl leading-tight text-brand-dark sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-brand-body sm:text-lg">{description}</p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
