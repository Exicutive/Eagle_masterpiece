import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { proposedServices } from "@/services/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Eagle Masterpiece Limited's proposed consulting, advisory, planning and professional development service areas.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        description="Proposed service areas designed to be confirmed, scoped and adapted through direct conversations with the company."
        eyebrow="Services"
        title="A disciplined range of advisory and development support"
      />
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Proposed portfolio</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">Support shaped around the problem, not a standardised promise.</h2>
            <p className="mt-5 text-base leading-8 text-brand-body">The service areas below reflect possible areas of interest and remain subject to company confirmation. Scope, availability and professional credentials should be agreed before any engagement.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {proposedServices.map((service, index) => (
              <article className="glass-card rounded-[1.25rem] p-6 reveal-up" key={service.id}>
                <div className="flex items-start gap-5">
                  <span className="text-xs font-bold text-brand-gold">0{index + 1}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Proposed service</p>
                    <h3 className="mt-3 text-2xl font-bold text-brand-dark">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-brand-body">{service.summary}</p>
                    <p className="mt-4 text-sm leading-7 text-brand-body">{service.description}</p>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.15em] text-brand-navy">Key areas</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {service.keyAreas.map((area) => (
                        <li className="border-l-2 border-brand-gold pl-3 text-sm text-brand-body" key={area}>{area}</li>
                      ))}
                    </ul>
                    <p className="mt-5 text-sm leading-7 text-brand-body"><strong className="text-brand-dark">Potential business value:</strong> {service.businessValue}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-brand-light-grey bg-brand-off-white py-16 sm:py-20">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-brand-body">Discuss a potential business, leadership, training or advisory enquiry and clarify the appropriate scope before commitment.</p>
          <ButtonLink href="/contact">Make an enquiry <ArrowRight aria-hidden="true" size={17} /></ButtonLink>
        </Container>
      </section>
    </>
  );
}
