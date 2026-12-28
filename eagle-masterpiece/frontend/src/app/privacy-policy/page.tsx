import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return <LegalPage breadcrumb="Privacy Policy" title="Draft privacy policy" sections={["Information we collect", "How information is used", "Data retention and security", "Your rights and contact"]} />;
}

function LegalPage({ breadcrumb, sections, title }: { breadcrumb: string; sections: string[]; title: string }) {
  return <><PageHero breadcrumb={breadcrumb} description="This is a draft legal-content framework. It must be reviewed, completed and approved by Eagle Masterpiece Limited and qualified legal advisers before publication." eyebrow="Draft — not approved for publication" title={title}/><section className="bg-brand-off-white py-16 sm:py-24"><Container className="max-w-4xl"><div className="glass-panel flex gap-4 rounded-[1.25rem] p-5 text-sm leading-7 text-brand-body reveal-up"><AlertTriangle aria-hidden="true" className="shrink-0 text-brand-gold" size={21}/> Draft only: this page does not yet state the company&apos;s final privacy practices.</div><div className="mt-12 space-y-6">{sections.map((section, index)=><article className="glass-card rounded-[1.25rem] p-6 reveal-up" key={section}><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">{String(index + 1).padStart(2,"0")}</p><h2 className="mt-3 font-display text-3xl text-brand-dark">{section}</h2><p className="mt-4 leading-8 text-brand-body">Draft clause placeholder. Verified policy language, lawful processing details, contact details and jurisdiction-specific requirements must be supplied and approved before this website is published.</p></article>)}</div></Container></section></>;
}
