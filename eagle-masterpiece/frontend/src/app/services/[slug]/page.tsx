import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { AppImage } from "@/components/ui/app-image";
import { ErrorState, EmptyState } from "@/components/ui/status-states";
import { ApiError, toMediaUrl } from "@/lib/api";
import { getService } from "@/services/content";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug).catch(() => undefined);
  const title = service?.meta_title || service?.title || "Service";
  const description = service?.meta_description || service?.summary;
  return { title, description, alternates: { canonical: `/services/${slug}` }, openGraph: { title, description, type: "website" } };
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const result = await getService(slug).then((service) => ({ service })).catch((error: unknown) => ({ error }));
  if ("error" in result) {
    if (result.error instanceof ApiError && result.error.status === 404) notFound();
    return <section className="bg-white py-20"><Container><ErrorState message="This service could not be loaded right now. Please try again shortly." title="Service unavailable" /></Container></section>;
  }
  const { service } = result;
  return <>
      <section className="bg-brand-off-white py-16 sm:py-20"><Container><Link className="text-sm font-bold text-brand-navy" href="/services">← All services</Link><p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{service.category?.title ?? "Service"}</p><h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-brand-dark sm:text-6xl">{service.title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-brand-body">{service.summary}</p></Container></section>
      <section className="bg-white py-20 sm:py-28"><Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24"><div>{service.image_url ? <AppImage alt="" className="mb-10 aspect-[16/9] w-full" height={720} src={toMediaUrl(service.image_url) ?? ""} width={1280} /> : null}<h2 className="font-display text-4xl text-brand-dark">Service overview</h2><TextContent value={service.description} empty="A detailed service description has not yet been published." /><h2 className="mt-12 font-display text-4xl text-brand-dark">Business value</h2><TextContent value={service.business_value} empty="Business value information has not yet been published." /></div><aside className="border-t border-brand-light-grey pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Key areas</p>{service.key_areas?.length ? <ul className="mt-5 space-y-4">{service.key_areas.map((area) => <li className="border-l-2 border-brand-gold pl-4 text-sm text-brand-body" key={area.id}>{area.title}</li>)}</ul> : <EmptyState className="mt-5 min-h-32" message="Key areas will appear when they are approved for publication." title="Areas to be confirmed" />}<ButtonLink className="mt-9" href="/contact">Make an enquiry</ButtonLink></aside></Container></section>
    </>;
}

function TextContent({ value, empty }: { value?: string; empty: string }) { return value ? <div className="mt-5 space-y-5 text-base leading-8 text-brand-body">{value.split(/\n{2,}/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div> : <p className="mt-5 text-base leading-8 text-brand-body">{empty}</p>; }
