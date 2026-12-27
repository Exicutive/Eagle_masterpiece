import type { Metadata } from "next";
import { FolderOpen, SlidersHorizontal } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/status-states";
import { PageHero } from "@/components/ui/page-hero";
import { publishedProjects } from "@/services/content";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHero breadcrumb="Projects" description="A future collection of approved project profiles and case studies, presented with the context necessary to understand each engagement." eyebrow="Projects" title="Work, documented with care" />
      <section className="bg-white py-16 sm:py-20"><Container className="flex flex-col gap-6 border-y border-brand-light-grey py-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><SlidersHorizontal aria-hidden="true" className="text-brand-gold" size={20}/><p className="text-sm font-semibold text-brand-dark">Project categories will be available when published.</p></div><span className="text-sm text-brand-body">No category filters available</span></Container></section>
      <section className="bg-white pb-20 sm:pb-28"><Container>{publishedProjects.length ? <div /> : <EmptyState message="There are no approved projects or case studies available for publication." title="Projects to be confirmed" />}</Container></section>
      <section className="bg-brand-off-white py-20 sm:py-28"><Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-20"><FolderOpen aria-hidden="true" className="size-16 text-brand-gold" strokeWidth={1.15}/><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Featured work</p><h2 className="mt-4 font-display text-4xl text-brand-dark">Featured projects will be selected from verified published work.</h2><p className="mt-5 text-base leading-8 text-brand-body">Each project profile is designed to support a clear overview, objectives, challenge, approach, outcomes, imagery and related work.</p></div></Container></section>
    </>
  );
}
