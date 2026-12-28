import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { insightCategories, proposedInsightTopics } from "@/services/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Proposed thought leadership themes and editorial topics for Eagle Masterpiece Limited.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Insights"
        description="An editorial plan for practical perspectives on business, finance, leadership and sustainable development."
        eyebrow="Insights"
        title="Ideas with room to be considered"
      />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Editorial themes</p>
          <h2 className="mt-4 font-display text-4xl text-brand-dark">Areas for future company perspectives</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {insightCategories.map((category) => (
              <article className="glass-card rounded-[1.25rem] p-6 reveal-up" key={category.id}>
                <h3 className="text-xl font-bold text-brand-dark">{category.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-body">{category.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container>
          <div className="border-b border-brand-light-grey pb-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Proposed article topics</p>
            <h2 className="mt-4 font-display text-4xl text-brand-dark">A structured pipeline, not unpublished claims</h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {proposedInsightTopics.map((topic, index) => (
              <article className="glass-card rounded-[1.25rem] p-6 reveal-up" key={topic}>
                <p className="text-xs font-bold text-brand-gold">0{index + 1}</p>
                <h3 className="mt-3 font-display text-2xl text-brand-dark">{topic}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-body">Proposed topic for a future, clearly attributed company publication.</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
