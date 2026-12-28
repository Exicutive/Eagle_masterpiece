import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { leadershipProfile, companyProfile } from "@/services/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Eagle Masterpiece Limited, its proposed mission and vision, values and professional approach.",
};

export default function AboutPage() {
  const foundation = [
    { title: "Proposed Mission", body: companyProfile.mission },
    { title: "Proposed Vision", body: companyProfile.vision },
    { title: "Our Business Philosophy", body: companyProfile.philosophy },
  ];

  return (
    <>
      <PageHero
        breadcrumb="About Us"
        description="A consulting, business and social enterprise organisation focused on informed decisions and practical progress."
        eyebrow={companyProfile.legal_name}
        title="About the company"
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Who we are</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">Business perspective with a broader purpose.</h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-brand-body">
            {companyProfile.introduction} The organisation is provisionally associated with consulting, management advisory, financial understanding, strategic planning, professional development and social enterprise. These areas remain subject to final company confirmation.
          </p>
        </Container>
      </section>

      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container>
          <div className="grid border-t border-brand-light-grey lg:grid-cols-3">
            {foundation.map((item) => (
              <article className="glass-card rounded-[1.25rem] p-6 reveal-up lg:[&:not(:last-child)]:mr-4" key={item.title}>
                <h2 className="font-display text-3xl text-brand-dark">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-brand-body">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Core values</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {companyProfile.core_values.map((value) => (
                <article className="glass-card rounded-[1.25rem] p-5 reveal-up" key={value.id}>
                  <h3 className="text-lg font-bold text-brand-dark">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-body">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Our approach</p>
            <h2 className="mt-5 font-display text-4xl text-brand-dark">From context to practical progress.</h2>
          </div>
          <ol className="space-y-5">
            {[
              ["Understand", "Clarify the challenge, relevant context and the people affected."],
              ["Think strategically", "Frame choices and priorities against available evidence and constraints."],
              ["Apply expertise", "Translate professional insight into clear, proportionate recommendations."],
              ["Collaborate", "Work with stakeholders to shape practical ownership and execution."],
              ["Create sustainable value", "Consider near-term actions and longer-term organisational and social consequences."],
            ].map(([title, description], index) => (
              <li className="border-l-2 border-brand-gold pl-5" key={title}>
                <span className="text-xs font-bold text-brand-gold">0{index + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-brand-dark">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-brand-body">{description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Leadership</p>
          <h2 className="mt-5 font-display text-4xl text-brand-dark">Professional leadership introduction</h2>
          <article className="mt-10 max-w-3xl border-t border-brand-light-grey pt-7">
            <h3 className="text-2xl font-bold text-brand-dark">{leadershipProfile.name}</h3>
            <p className="mt-1 text-sm font-semibold text-brand-gold">{leadershipProfile.designation}</p>
            <p className="mt-5 text-base leading-8 text-brand-body">{leadershipProfile.biography}</p>
            <p className="mt-5 text-sm leading-7 text-brand-body">Official company designation, qualifications and employment history should be confirmed before formal publication.</p>
          </article>
        </Container>
      </section>

      <section className="bg-brand-navy py-16 text-white">
        <Container className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Connect</p>
            <h2 className="mt-4 font-display text-3xl">Looking to begin a conversation?</h2>
          </div>
          <ButtonLink className="bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/contact">Contact us</ButtonLink>
        </Container>
      </section>
    </>
  );
}
