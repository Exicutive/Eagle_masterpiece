import type { Metadata } from "next";
import { FolderOpen } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { projectCategories } from "@/services/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Project portfolio categories proposed for Eagle Masterpiece Limited.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Projects"
        description="A professional portfolio structure for verified engagements, case studies and documented outcomes."
        eyebrow="Projects"
        title="Work, documented with care"
      />
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="border-y border-brand-light-grey py-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Portfolio categories</p>
            <h2 className="mt-4 font-display text-3xl text-brand-dark">Areas that future project profiles may cover</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projectCategories.map((category) => (
              <article className="glass-card rounded-[1.25rem] p-6 reveal-up" key={category.id}>
                <h3 className="text-xl font-bold text-brand-dark">{category.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-body">{category.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-20">
          <FolderOpen aria-hidden="true" className="size-16 text-brand-gold" strokeWidth={1.15}/>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Verified work only</p>
            <h2 className="mt-4 font-display text-4xl text-brand-dark">No case studies are presented until the work can be confirmed.</h2>
            <p className="mt-5 text-base leading-8 text-brand-body">Future project profiles can include a clear overview, objectives, challenge, approach, outcomes, approved imagery and related engagements. Client names and performance claims should be published only with verified information and appropriate permissions.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
