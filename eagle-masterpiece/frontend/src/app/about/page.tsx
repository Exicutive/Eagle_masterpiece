import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/status-states";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "About Us" };

const placeholders = ["Mission", "Vision", "Core values", "Our philosophy"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        description="A consulting, business and social enterprise organisation associated with Lagos, Nigeria. The organisation’s detailed profile will be presented as verified information is approved."
        eyebrow="About Eagle Masterpiece Limited"
        title="A clear foundation for an evolving company story"
      />
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Who we are</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">Business perspective, social-enterprise orientation.</h2>
          </div>
          <div className="max-w-2xl text-base leading-8 text-brand-body">
            <p>Eagle Masterpiece Limited&apos;s public presence is being developed to communicate its consulting, business and social-enterprise orientation with clarity and care.</p>
            <p className="mt-6">Company history, formal positioning and the full leadership profile will be added only after the company has confirmed them.</p>
            <Link className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold" href="/contact">
              Start a conversation <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </Container>
      </section>
      <section className="bg-brand-off-white py-20 sm:py-28">
        <Container>
          <div className="grid border-t border-brand-light-grey sm:grid-cols-2 lg:grid-cols-4">
            {placeholders.map((item, index) => (
              <article className="border-b border-brand-light-grey py-8 sm:px-6 sm:[&:not(:nth-child(2n))]:border-r lg:px-8 lg:[&:not(:nth-child(2n))]:border-r lg:[&:nth-child(2n)]:border-r-0 lg:[&:not(:last-child)]:border-r" key={item}>
                <span className="font-display text-2xl text-brand-gold">0{index + 1}</span>
                <h2 className="mt-8 text-xl font-bold text-brand-dark">{item}</h2>
                <p className="mt-3 text-sm leading-7 text-brand-body">Editable placeholder awaiting company confirmation.</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Leadership</p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">The people behind the work</h2>
          </div>
          <EmptyState message="Leadership profiles will be published when approved by Eagle Masterpiece Limited." title="Leadership introductions to be confirmed" />
        </Container>
      </section>
      <section className="bg-brand-navy py-16 text-white sm:py-20">
        <Container className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Connect</p><h2 className="mt-4 font-display text-3xl">Looking to begin a conversation?</h2></div>
          <ButtonLink className="bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/contact">Contact us <Check aria-hidden="true" size={17} /></ButtonLink>
        </Container>
      </section>
    </>
  );
}
