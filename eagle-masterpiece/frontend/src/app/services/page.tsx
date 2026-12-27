import type { Metadata } from "next";
import { ArrowRight, CircleDashed } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/status-states";
import { PageHero } from "@/components/ui/page-hero";
import { getServices } from "@/services/content";

export const metadata: Metadata = { title: "Services" };
export const instant = false;

export default async function ServicesPage() {
  const result = await getServices().catch(() => undefined);
  return (
    <>
      <PageHero breadcrumb="Services" description="A future-facing overview of the company’s confirmed advisory, consulting and business services." eyebrow="Services" title="A service portfolio built on verified information" />
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div><CircleDashed aria-hidden="true" className="text-brand-gold" size={30} strokeWidth={1.25} /><h2 className="mt-6 font-display text-4xl leading-tight text-brand-dark">Confirmed services will be published here.</h2><p className="mt-5 text-base leading-8 text-brand-body">Each published service will include scope, business value, key areas covered, approved imagery and an enquiry path.</p></div>
          {result?.results.length ? <div className="space-y-6">{result.results.map(service => <article className="border-t border-brand-light-grey py-6" key={service.id}><h3 className="text-2xl font-bold text-brand-dark">{service.title}</h3><p className="mt-3 text-brand-body">{service.summary}</p><a className="mt-4 inline-block text-sm font-bold text-brand-navy" href={`/services/${service.slug}`}>Explore service</a></article>)}</div> : <EmptyState message="No service offerings have been verified for publication yet." title="Services to be confirmed" />}
        </Container>
      </section>
      <section className="border-y border-brand-light-grey bg-brand-off-white py-16 sm:py-20"><Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-2xl text-sm leading-7 text-brand-body">Have a question about a prospective engagement? Please send an enquiry and the company can clarify available services.</p><ButtonLink href="/contact">Make an enquiry <ArrowRight aria-hidden="true" size={17} /></ButtonLink></Container></section>
    </>
  );
}
