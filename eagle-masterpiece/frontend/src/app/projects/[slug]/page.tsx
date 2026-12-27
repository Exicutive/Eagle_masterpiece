import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { AppImage } from "@/components/ui/app-image";
import { ErrorState, EmptyState } from "@/components/ui/status-states";
import { ApiError, toMediaUrl } from "@/lib/api";
import { getProject } from "@/services/content";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug).catch(() => undefined);
  const title = project?.meta_title || project?.title || "Project";
  const description = project?.meta_description || project?.summary;
  return { title, description, alternates: { canonical: `/projects/${slug}` }, openGraph: { title, description, type: "website" } };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const result = await getProject(slug).then((project) => ({ project })).catch((error: unknown) => ({ error }));
  if ("error" in result) {
    if (result.error instanceof ApiError && result.error.status === 404) notFound();
    return <section className="bg-white py-20"><Container><ErrorState message="This project could not be loaded right now. Please try again shortly." title="Project unavailable" /></Container></section>;
  }
  const { project } = result;
  return <><section className="bg-brand-off-white py-16 sm:py-20"><Container><Link className="text-sm font-bold text-brand-navy" href="/projects">← All projects</Link><p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{project.category?.title ?? "Project"}</p><h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-brand-dark sm:text-6xl">{project.title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-brand-body">{project.summary}</p></Container></section><section className="bg-white py-20 sm:py-28"><Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24"><div>{project.images?.length ? <div className="mb-10 grid gap-4 sm:grid-cols-2">{project.images.map((image) => <figure key={image.id}><AppImage alt={image.alt_text || project.title} className="aspect-[4/3] w-full" height={900} src={toMediaUrl(image.image_url) ?? ""} width={1200} />{image.caption ? <figcaption className="mt-2 text-xs text-brand-body">{image.caption}</figcaption> : null}</figure>)}</div> : null}<DetailSection title="Overview" value={project.overview} /><DetailSection title="Challenge" value={project.challenge} /><DetailSection title="Approach" value={project.approach} /></div><aside className="space-y-10 border-t border-brand-light-grey pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"><TextList title="Objectives" items={project.objectives?.map((item) => item.text)} /><TextList title="Outcomes" items={project.outcomes?.map((item) => item.text)} /><ButtonLink href="/contact">Discuss an engagement</ButtonLink></aside></Container></section>{project.related_projects?.length ? <section className="bg-brand-off-white py-16"><Container><h2 className="font-display text-3xl text-brand-dark">Related projects</h2><div className="mt-7 grid gap-5 sm:grid-cols-2">{project.related_projects.map((related) => <Link className="border-t border-brand-light-grey py-5 text-brand-dark" href={`/projects/${related.slug}`} key={related.id}><strong>{related.title}</strong><span className="mt-2 block text-sm text-brand-body">{related.summary}</span></Link>)}</div></Container></section> : null}</>;
}

function DetailSection({ title, value }: { title: string; value?: string }) { return value ? <section className="mb-12"><h2 className="font-display text-4xl text-brand-dark">{title}</h2><div className="mt-5 space-y-5 text-base leading-8 text-brand-body">{value.split(/\n{2,}/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section> : null; }
function TextList({ title, items }: { title: string; items?: string[] }) { return <section><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{title}</p>{items?.length ? <ul className="mt-5 space-y-4">{items.map((item) => <li className="border-l-2 border-brand-gold pl-4 text-sm leading-7 text-brand-body" key={item}>{item}</li>)}</ul> : <EmptyState className="mt-5 min-h-28" message={`${title} will appear when published.`} title={`${title} to be confirmed`} />}</section>; }
