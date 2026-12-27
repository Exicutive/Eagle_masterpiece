import type { Metadata } from "next";
import { Building2, Handshake, MapPin, MessageSquare } from "lucide-react";

import { ContactEnquiryForm } from "@/components/sections/contact-enquiry-form";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero breadcrumb="Contact Us" description="Use the form below for general enquiries, potential partnerships and consultation discussions. Published contact details will be added once confirmed." eyebrow="Contact" title="Begin the conversation" />
      <section className="bg-white py-20 sm:py-28"><Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24"><aside className="space-y-8"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">How can we help?</p><h2 className="mt-5 font-display text-4xl leading-tight text-brand-dark">Tell us what you&apos;d like to discuss.</h2><p className="mt-5 text-base leading-8 text-brand-body">Your enquiry will be directed through the company&apos;s contact-management system when the public API is connected.</p></div><div className="space-y-5 border-t border-brand-light-grey pt-7 text-sm text-brand-body"><ContactPlaceholder icon={MessageSquare} text="Email address to be confirmed"/><ContactPlaceholder icon={Building2} text="Organisation contact details to be confirmed"/><ContactPlaceholder icon={MapPin} text="Location information will be published when verified"/><ContactPlaceholder icon={Handshake} text="Partnership and consultation enquiries are welcome"/></div></aside><div className="border border-brand-light-grey bg-brand-off-white p-6 sm:p-9"><ContactEnquiryForm /></div></Container></section>
    </>
  );
}

function ContactPlaceholder({ icon: Icon, text }: { icon: typeof MessageSquare; text: string }) {
  return <div className="flex items-start gap-3"><Icon aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold" size={18}/><span>{text}</span></div>;
}
