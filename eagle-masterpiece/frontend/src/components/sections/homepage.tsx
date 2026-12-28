import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { homepageContent, placeholderProjects, proposedApproach } from "@/constants/homepage";
import { companyProfile, impactFocusAreas, proposedInsightTopics, proposedServices } from "@/services/content";

export async function Homepage() {
  return (
    <>
      <section className="bg-brand-navy py-20 text-white sm:py-28 lg:py-36">
        <Container className="max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{homepageContent.hero.eyebrow}</p>
          <h1 className="mt-6 font-display text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">{homepageContent.hero.headline}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200">{homepageContent.hero.introduction}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink className="bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/services">Explore Our Services <ArrowRight aria-hidden="true" size={17}/></ButtonLink>
            <ButtonLink className="border-white text-white hover:bg-white hover:text-brand-navy" href="/contact" variant="secondary">Contact Us</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Who we are</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">Business insight, strategic thinking and social purpose.</h2>
          </div>
          <div>
            <p className="text-base leading-8 text-brand-body">{companyProfile.introduction}</p>
            {companyProfile.core_values.length ? (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {companyProfile.core_values.slice(0, 4).map((value) => (
                  <li className="border-l-2 border-brand-gold pl-4 text-sm text-brand-body" key={value.id}>
                    <strong className="block text-brand-dark">{value.title}</strong>
                    {value.description}
                  </li>
                ))}
              </ul>
            ) : null}
            <Link className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-navy" href="/about">Learn about the company <ArrowRight aria-hidden="true" size={16}/></Link>
          </div>
        </Container>
      </section>

      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Our services</p>
              <h2 className="mt-4 font-display text-4xl text-brand-dark">Proposed areas of expertise</h2>
            </div>
            <Link className="text-sm font-bold text-brand-navy" href="/services">View all services</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {proposedServices.map((service) => (
              <article className="border-t border-brand-light-grey py-7" key={service.id}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Proposed service</p>
                <h3 className="mt-3 text-xl font-bold text-brand-dark">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-body">{service.summary}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Our approach</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl text-brand-dark">Clear thinking, professional expertise and practical follow-through.</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {proposedApproach.map((step) => (
              <article className="border-t border-brand-gold bg-brand-off-white p-6" key={step.number}>
                <p className="text-xs font-bold text-brand-gold">{step.number}</p>
                <h3 className="mt-4 font-display text-2xl text-brand-dark">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-brand-body">{step.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-navy py-20 text-white sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Our impact</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">Social enterprise with responsible intent.</h2>
            <Link className="mt-7 inline-flex gap-2 text-sm font-bold text-brand-gold" href="/impact">Explore impact <ArrowRight aria-hidden="true" size={16}/></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {impactFocusAreas.slice(0, 4).map((area) => (
              <article className="border border-white/15 p-6" key={area.id}>
                <h3 className="font-display text-2xl">{area.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-200">{area.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Featured projects</p>
              <h2 className="mt-4 font-display text-4xl text-brand-dark">Verified work will speak for itself.</h2>
            </div>
            <Link className="text-sm font-bold text-brand-navy" href="/projects">View project portfolio</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {placeholderProjects.map((project) => (
              <article className="border-t border-brand-light-grey py-7" key={project.title}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">{project.category}</p>
                <h3 className="mt-3 font-display text-3xl text-brand-dark">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-brand-body">No fictional case study is presented. Verified project information can be added here after approval.</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Insights</p>
              <h2 className="mt-4 font-display text-4xl text-brand-dark">Future perspectives for professional audiences</h2>
            </div>
            <Link className="text-sm font-bold text-brand-navy" href="/insights">Visit insights</Link>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {proposedInsightTopics.slice(0, 3).map((topic) => (
              <article className="border-t border-brand-light-grey py-7" key={topic}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Proposed topic</p>
                <h3 className="mt-3 font-display text-2xl text-brand-dark">{topic}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="bg-brand-navy px-7 py-12 text-white sm:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Contact</p>
          <h2 className="mt-5 font-display text-4xl">Start a conversation.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200">Discuss a business consultation, professional training requirement, partnership opportunity or social enterprise engagement.</p>
          <ButtonLink className="mt-7 bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/contact">Contact us <ExternalLink aria-hidden="true" size={16}/></ButtonLink>
        </Container>
      </section>
    </>
  );
}
