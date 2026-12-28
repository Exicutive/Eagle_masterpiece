import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { homepageContent } from "@/constants/homepage";
import { companyProfile, proposedServices } from "@/services/content";

export async function Homepage() {
  return (
    <>
      <section
        aria-label="Professional office and collaborative team"
        className="relative isolate overflow-hidden bg-brand-navy py-20 text-white sm:py-28 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url("${homepageContent.hero.image}")` }}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-navy/80" />
        <Container className="max-w-5xl reveal-up">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
            {homepageContent.hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
            {homepageContent.hero.headline}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-100">
            {homepageContent.hero.introduction}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink className="bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/services">
              Explore Our Services <ArrowRight aria-hidden="true" size={17} />
            </ButtonLink>
            <ButtonLink className="border-white text-white hover:bg-white hover:text-brand-navy" href="/contact" variant="secondary">
              Contact Us
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="glass-panel rounded-[1.5rem] p-7 reveal-up">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Who we are</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">
              Business insight, strategic thinking and social purpose.
            </h2>
            <div
              aria-label="Professionals working together around a table"
              className="mt-8 min-h-72 rounded-sm bg-cover bg-center"
              role="img"
              style={{ backgroundImage: `url("${homepageContent.teamImage}")` }}
            />
          </div>
          <div>
            <p className="text-base leading-8 text-brand-body">{companyProfile.introduction}</p>
            <Link className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-navy" href="/about">
              Learn about the company <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div aria-hidden="true" className="absolute left-1/2 top-10 size-72 -translate-x-1/2 rounded-full bg-brand-gold/10 blur-3xl" />
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Our services</p>
              <h2 className="mt-4 font-display text-4xl text-brand-dark">Proposed areas of expertise</h2>
            </div>
            <Link className="text-sm font-bold text-brand-navy" href="/services">
              View all services
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {proposedServices.slice(0, 3).map((service) => (
              <article className="glass-panel rounded-[1.25rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(16,36,58,0.14)] reveal-up" key={service.id}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Proposed service</p>
                <h3 className="mt-3 text-xl font-bold text-brand-dark">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-body">{service.summary}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="flex flex-col gap-7 bg-brand-navy px-7 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Start a conversation</p>
            <h2 className="mt-4 font-display text-4xl">How can Eagle Masterpiece help?</h2>
          </div>
          <ButtonLink className="bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/contact">
            Contact us <ExternalLink aria-hidden="true" size={16} />
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
