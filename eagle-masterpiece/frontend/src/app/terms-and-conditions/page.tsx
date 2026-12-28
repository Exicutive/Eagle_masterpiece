import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Terms and Conditions" };

const sections = ["Use of this website", "Content and intellectual property", "External links and availability", "Limitation of liability", "Applicable law and contact"];

export default function TermsAndConditionsPage() {
  return <><PageHero breadcrumb="Terms and Conditions" description="This is a draft legal-content framework. It must be reviewed, completed and approved by Eagle Masterpiece Limited and qualified legal advisers before publication." eyebrow="Draft — not approved for publication" title="Draft terms and conditions"/><section className="bg-brand-off-white py-16 sm:py-24"><Container className="max-w-4xl"><div className="glass-panel flex gap-4 rounded-[1.25rem] p-5 text-sm leading-7 text-brand-body reveal-up"><AlertTriangle aria-hidden="true" className="shrink-0 text-brand-gold" size={21}/> Draft only: this page does not yet state the company&apos;s final terms and conditions.</div><div className="mt-12 space-y-6">{sections.map((section,index)=><article className="glass-card rounded-[1.25rem] p-6 reveal-up" key={section}><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">{String(index+1).padStart(2,"0")}</p><h2 className="mt-3 font-display text-3xl text-brand-dark">{section}</h2><p className="mt-4 leading-8 text-brand-body">Draft clause placeholder. Final terms, contact details, governing-law wording and other legal requirements must be provided and approved before publication.</p></article>)}</div></Container></section></>;
}
