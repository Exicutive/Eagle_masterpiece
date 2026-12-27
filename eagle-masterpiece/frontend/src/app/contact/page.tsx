import type { Metadata } from "next";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

import { ContactEnquiryForm } from "@/components/sections/contact-enquiry-form";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getCompanyProfile } from "@/services/content";

export const metadata: Metadata = { title: "Contact Us" };
export const instant = false;

export default async function ContactPage() {
  const company = await getCompanyProfile().catch(() => undefined);
  const contactItems = [
    company?.email ? { icon: Mail, label: company.email, href: `mailto:${company.email}` } : undefined,
    company?.phone ? { icon: Phone, label: company.phone, href: `tel:${company.phone.replace(/\s/g, "")}` } : undefined,
    company?.address ? { icon: MapPin, label: company.address } : undefined,
  ].filter(Boolean) as { icon: typeof Mail; label: string; href?: string }[];
  return <><PageHero breadcrumb="Contact Us" description="Use the form below for general enquiries, potential partnerships and consultation discussions." eyebrow="Contact" title="Begin the conversation" /><section className="bg-white py-20 sm:py-28"><Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24"><aside className="space-y-8"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">How can we help?</p><h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">Tell us what you&apos;d like to discuss.</h2><p className="mt-5 text-base leading-8 text-brand-body">Your enquiry is sent securely to the company&apos;s contact-management system.</p></div><div className="space-y-5 border-t border-brand-light-grey pt-7 text-sm text-brand-body">{contactItems.length ? contactItems.map((item) => <ContactItem {...item} key={item.label} />) : <ContactItem icon={Building2} label="Published contact details will appear here when confirmed." />}<ContactItem icon={Building2} label="Partnership and consultation enquiries are welcome." /></div>{company?.social_links.length ? <div className="flex flex-wrap gap-4 text-sm font-bold text-brand-navy">{company.social_links.map((link) => <a href={link.url} key={link.id} rel="noreferrer" target="_blank">{link.label}</a>)}</div> : null}</aside><div className="border border-brand-light-grey bg-brand-off-white p-6 sm:p-9"><ContactEnquiryForm /></div></Container></section></>;
}

function ContactItem({ icon: Icon, label, href }: { icon: typeof Mail; label: string; href?: string }) { const content = <span>{label}</span>; return <div className="flex items-start gap-3"><Icon aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold" size={18}/>{href ? <a className="hover:text-brand-navy hover:underline" href={href}>{content}</a> : content}</div>; }
