import type { Metadata } from "next";
import { Search } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/status-states";
import { PageHero } from "@/components/ui/page-hero";
import { publishedArticles } from "@/services/content";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return (
    <>
      <PageHero breadcrumb="Insights" description="An editorial space for approved perspectives, research and company updates." eyebrow="Insights" title="Ideas with room to be considered" />
      <section className="bg-white py-16 sm:py-20"><Container><div className="grid gap-4 border-y border-brand-light-grey py-5 lg:grid-cols-[1fr_20rem]"><div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-brand-body"><span className="font-semibold text-brand-dark">Categories</span><span>Categories will appear with published articles.</span></div><label className="relative"><span className="sr-only">Search insights</span><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-body" size={18}/><input className="min-h-11 w-full border border-brand-light-grey bg-white py-2 pl-10 pr-3 text-sm text-brand-dark outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" disabled placeholder="Search will be available with published insights" type="search"/></label></div></Container></section>
      <section className="bg-brand-off-white py-20 sm:py-28"><Container><div className="border-b border-brand-light-grey pb-9"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Featured article</p><h2 className="mt-4 font-display text-4xl text-brand-dark">Featured editorial content to be confirmed.</h2></div><div className="mt-10">{publishedArticles.length ? <div /> : <EmptyState message="Articles and updates will appear once editorial content is approved and published." title="No insights published" />}</div></Container></section>
    </>
  );
}
