import type { Metadata } from "next";
import { HeartHandshake, UsersRound } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/status-states";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Our Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageHero breadcrumb="Our Impact" description="An introduction to Eagle Masterpiece Limited’s social-enterprise orientation. Stories, programmes and partnerships will be published only after confirmation." eyebrow="Social enterprise" title="Purpose belongs in the conversation" />
      <section className="bg-brand-navy py-20 text-white sm:py-28"><Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Social-enterprise orientation</p><h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">A space for the company&apos;s impact story to take shape responsibly.</h2><p className="mt-6 max-w-2xl text-base leading-8 text-slate-200">This page provides a structured home for verified focus areas, initiatives, engagement activity, partnerships and impact stories—without substituting assumptions for evidence.</p></div><div className="relative min-h-64 border border-brand-gold/40 p-7 sm:p-9"><HeartHandshake aria-hidden="true" className="text-brand-gold" size={38} strokeWidth={1.25}/><p className="mt-16 font-display text-3xl leading-tight">Details to be confirmed with the company.</p></div></Container></section>
      <section className="bg-white py-20 sm:py-28"><Container><div className="grid gap-8 lg:grid-cols-3"><EmptyState message="Focus areas will appear after they are confirmed." title="Focus areas pending" /><EmptyState message="Verified programmes and initiatives will be presented here." title="No initiatives published" /><EmptyState message="Partnership and community engagement information will be added on approval." title="No engagement stories published" /></div></Container></section>
      <section className="border-t border-brand-light-grey bg-brand-off-white py-16"><Container className="flex gap-5"><UsersRound aria-hidden="true" className="shrink-0 text-brand-gold" size={24}/><p className="max-w-3xl text-sm leading-7 text-brand-body">Beneficiary information, programme outcomes, partner names and impact statistics are intentionally omitted until verified.</p></Container></section>
    </>
  );
}
