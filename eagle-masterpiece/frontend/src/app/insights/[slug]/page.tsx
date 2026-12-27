import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui/container";
import { ErrorState } from "@/components/ui/status-states";
import { ApiError } from "@/lib/api";
import { getArticle } from "@/services/content";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug).catch(() => undefined);
  const title = article?.meta_title || article?.title || "Insight";
  const description = article?.meta_description || article?.excerpt;
  return { title, description, alternates: { canonical: `/insights/${slug}` }, openGraph: { title, description, type: "article" } };
}

export default async function InsightDetailPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const result = await getArticle(slug).then((article) => ({ article })).catch((error: unknown) => ({ error }));
  if ("error" in result) {
    if (result.error instanceof ApiError && result.error.status === 404) notFound();
    return <section className="bg-white py-20"><Container><ErrorState message="This article could not be loaded right now. Please try again shortly." title="Insight unavailable" /></Container></section>;
  }
  const { article } = result;
  const publishedOn = article.published_at ? new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(new Date(article.published_at)) : undefined;
  return <><article className="bg-white py-16 sm:py-24"><Container className="max-w-3xl"><Link className="text-sm font-bold text-brand-navy" href="/insights">← All insights</Link><p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{article.category?.title ?? "Insight"}</p><h1 className="mt-4 font-display text-5xl leading-tight text-brand-dark sm:text-6xl">{article.title}</h1><p className="mt-6 text-xl leading-8 text-brand-body">{article.excerpt}</p><p className="mt-6 text-sm text-brand-body">{[article.author_name, publishedOn].filter(Boolean).join(" · ")}</p><div className="mt-12 space-y-6 text-base leading-8 text-brand-body">{article.content?.split(/\n{2,}/).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="mt-12 border-t border-brand-light-grey pt-6"><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">Share this article</p><div className="mt-4 flex gap-4 text-sm font-bold text-brand-navy"><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`/insights/${article.slug}`)}`} rel="noreferrer" target="_blank">LinkedIn</a><a href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`/insights/${article.slug}`)}`}>Email</a></div></div></Container></article>{article.related_articles?.length ? <section className="bg-brand-off-white py-16"><Container className="max-w-3xl"><h2 className="font-display text-3xl text-brand-dark">Related articles</h2><div className="mt-7 space-y-4">{article.related_articles.map((related) => <Link className="block border-t border-brand-light-grey py-5 text-brand-dark" href={`/insights/${related.slug}`} key={related.id}><strong>{related.title}</strong><span className="mt-2 block text-sm text-brand-body">{related.excerpt}</span></Link>)}</div></Container></section> : null}</>;
}
