import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { impactFocusAreas } from "@/services/content";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Eagle Masterpiece Limited's proposed social enterprise and community impact focus areas.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Impact"
        description="A proposed social-enterprise orientation for community development, capability building and responsible progress."
        eyebrow="Social enterprise"
        title="Purpose that supports lasting value"
      />
      <section className="bg-brand-navy py-20 text-white sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Proposed philosophy</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">Social responsibility should inform how work creates value.</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-200">Eagle Masterpiece Limited can approach social enterprise as a way to connect professional capability with community needs. No programmes, beneficiaries, partnerships or outcomes are presented until they are verified.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {impactFocusAreas.map((area) => (
              <article className="glass-card-dark rounded-[1.25rem] p-6 reveal-up" key={area.id}>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-gold">Proposed focus</p>
                <h3 className="mt-3 font-display text-2xl">{area.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-200">{area.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Future initiatives</p>
            <h2 className="mt-5 font-display text-4xl text-brand-dark">A responsible structure for verified work.</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-brand-body">Future initiative profiles can document the context, intended participants, partners, activities and evidence of progress. Until that information is available, the focus areas remain proposals rather than claims of completed programmes or measured impact.</p>
        </Container>
      </section>
    </>
  );
}
