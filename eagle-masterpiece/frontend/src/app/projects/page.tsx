import type { Metadata } from "next";
import Link from "next/link";
import { FolderOpen, SlidersHorizontal } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EmptyState, ErrorState } from "@/components/ui/status-states";
import { PageHero } from "@/components/ui/page-hero";
import { getProjectCategories, getProjects } from "@/services/content";

export const metadata: Metadata = { title: "Projects" };
export const instant = false;

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : "";
  const [result, categories] = await Promise.all([getProjects({ category__slug: category || undefined }).catch(() => undefined), getProjectCategories().catch(() => undefined)]);
  return (
    <>
      <PageHero breadcrumb="Projects" description="A future collection of approved project profiles and case studies, presented with the context necessary to understand each engagement." eyebrow="Projects" title="Work, documented with care" />
      <section className="bg-white py-16 sm:py-20"><Container className="flex flex-col gap-6 border-y border-brand-light-grey py-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><SlidersHorizontal aria-hidden="true" className="text-brand-gold" size={20}/><nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label="Project categories"><Link className={!category ? "font-bold text-brand-navy" : "text-brand-body"} href="/projects">All projects</Link>{categories?.results.map((item) => <Link className={category === item.slug ? "font-bold text-brand-navy" : "text-brand-body"} href={`/projects?category=${encodeURIComponent(item.slug)}`} key={item.id}>{item.title}</Link>)}</nav></div></Container></section>
      <section className="bg-white pb-20 sm:pb-28"><Container>{!result ? <ErrorState message="Projects are unavailable right now. Please try again shortly." title="Content service unavailable" /> : result.results.length ? <div className="space-y-6">{result.results.map(project => <article className="border-t border-brand-light-grey py-6" key={project.id}><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">{project.category?.title}</p><h2 className="mt-3 font-display text-3xl text-brand-dark">{project.title}</h2><p className="mt-3 text-brand-body">{project.summary}</p><Link className="mt-4 inline-block text-sm font-bold text-brand-navy" href={`/projects/${project.slug}`}>View project</Link></article>)}</div> : <EmptyState message="There are no approved projects or case studies available for publication." title="Projects to be confirmed" />}</Container></section>
      <section className="bg-brand-off-white py-20 sm:py-28"><Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-20"><FolderOpen aria-hidden="true" className="size-16 text-brand-gold" strokeWidth={1.15}/><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Featured work</p><h2 className="mt-4 font-display text-4xl text-brand-dark">Featured projects will be selected from verified published work.</h2><p className="mt-5 text-base leading-8 text-brand-body">Each project profile is designed to support a clear overview, objectives, challenge, approach, outcomes, imagery and related work.</p></div></Container></section>
    </>
  );
}
