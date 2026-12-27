import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";

import { Container } from "@/components/ui/container";
import { ErrorState, EmptyState } from "@/components/ui/status-states";
import { PageHero } from "@/components/ui/page-hero";
import { getArticles, getBlogCategories } from "@/services/content";

export const metadata: Metadata = { title: "Insights" };
export const instant = false;

export default async function InsightsPage({ searchParams }: PageProps<"/insights">) {
  const params = await searchParams;
  const search = typeof params.search === "string" ? params.search.trim() : "";
  const category = typeof params.category === "string" ? params.category : "";
  const [articles, categories] = await Promise.all([getArticles({ search: search || undefined, category__slug: category || undefined }).catch(() => undefined), getBlogCategories().catch(() => undefined)]);
  return <><PageHero breadcrumb="Insights" description="An editorial space for approved perspectives, research and company updates." eyebrow="Insights" title="Ideas with room to be considered" /><section className="bg-white py-16 sm:py-20"><Container><div className="grid gap-4 border-y border-brand-light-grey py-5 lg:grid-cols-[1fr_20rem]"><nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm" aria-label="Insight categories"><Link className={!category ? "font-bold text-brand-navy" : "text-brand-body hover:text-brand-navy"} href="/insights">All articles</Link>{categories?.results.map((item) => <Link className={category === item.slug ? "font-bold text-brand-navy" : "text-brand-body hover:text-brand-navy"} href={`/insights?category=${encodeURIComponent(item.slug)}`} key={item.id}>{item.title}</Link>)}</nav><form action="/insights" className="relative"><span className="sr-only">Search insights</span>{category ? <input name="category" type="hidden" value={category} /> : null}<Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-body" size={18}/><input className="min-h-11 w-full border border-brand-light-grey bg-white py-2 pl-10 pr-3 text-sm text-brand-dark outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold" defaultValue={search} name="search" placeholder="Search insights" type="search" /></form></div></Container></section><section className="bg-brand-off-white py-20 sm:py-28"><Container><div className="border-b border-brand-light-grey pb-9"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">{search ? "Search results" : "Published insights"}</p><h2 className="mt-4 font-display text-4xl text-brand-dark">{search ? `Results for “${search}”` : "Perspectives and updates"}</h2></div><div className="mt-10">{!articles ? <ErrorState message="Insights are unavailable right now. Please try again shortly." title="Content service unavailable" /> : articles.results.length ? articles.results.map((article) => <article className="border-t border-brand-light-grey py-7" key={article.id}><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">{article.category?.title}</p><h2 className="mt-3 font-display text-3xl text-brand-dark">{article.title}</h2><p className="mt-3 max-w-2xl leading-7 text-brand-body">{article.excerpt}</p><Link className="mt-4 inline-block text-sm font-bold text-brand-navy" href={`/insights/${article.slug}`}>Read article</Link></article>) : <EmptyState message="No published insights match the selected criteria." title="No insights found" />}</div></Container></section></>;
}
