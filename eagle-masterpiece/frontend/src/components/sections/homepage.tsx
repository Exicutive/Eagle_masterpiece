import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MoveRight } from "lucide-react";

import {
  homepageContent,
  placeholderInsights,
  placeholderProjects,
  proposedApproach,
  proposedServices,
} from "@/constants/homepage";
import { ButtonLink } from "@/components/ui/button";
import { AppImage } from "@/components/ui/app-image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

function TextLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <Link
      className="group inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition hover:text-brand-secondary-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
      href={href}
    >
      {children}
      <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" size={16} />
    </Link>
  );
}

export function Homepage() {
  return (
    <>
      <HeroSection />
      <WhoWeAreSection />
      <ServicesSection />
      <ApproachSection />
      <ImpactSection />
      <ProjectsSection />
      <InsightsSection />
      <ContactSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-y-0 right-0 hidden w-[53%] lg:block">
        {/* An intentionally non-specific workplace image, replaceable through CMS media later. */}
        <AppImage
          alt="Modern professional workspace"
          className="size-full object-cover"
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 53vw"
          src={homepageContent.hero.image}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/35 to-transparent" />
        <div className="absolute inset-0 bg-brand-secondary-navy/15" />
      </div>
      <div className="absolute right-[11%] top-16 hidden size-40 border border-brand-gold/45 lg:block" />
      <Container className="relative grid min-h-[calc(100svh-4.5rem)] items-center py-20 sm:py-24 lg:min-h-[43rem] lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
            {homepageContent.hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] sm:text-6xl lg:max-w-2xl lg:text-7xl">
            {homepageContent.hero.headline}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-200">
            {homepageContent.hero.introduction}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink className="bg-brand-gold text-brand-dark hover:bg-[#d5b574]" href="/services">
              Explore our services <ArrowRight aria-hidden="true" size={17} />
            </ButtonLink>
            <ButtonLink className="border-white text-white hover:bg-white hover:text-brand-navy" href="/contact" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
          <div className="relative mt-12 aspect-[16/10] overflow-hidden border border-white/10 lg:hidden">
            <AppImage
              alt="Modern professional workspace"
              fill
              sizes="(max-width: 1023px) 100vw, 0px"
              src={homepageContent.hero.image}
            />
            <div className="absolute inset-0 bg-brand-navy/20" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function WhoWeAreSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Who we are</p>
          <p className="mt-5 max-w-sm font-display text-3xl leading-tight text-brand-dark sm:text-4xl">
            Business perspective with social-enterprise orientation.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-lg leading-8 text-brand-body">
            Eagle Masterpiece Limited brings together a consulting, business and social-enterprise orientation. Its detailed profile, philosophy and official positioning will be maintained as confirmed company information becomes available.
          </p>
          <div className="mt-8 border-l-2 border-brand-gold pl-5 text-sm leading-7 text-brand-body">
            This website is structured to present verified information clearly, professionally and responsibly.
          </div>
          <div className="mt-8"><TextLink href="/about">Discover Eagle Masterpiece Limited</TextLink></div>
        </Reveal>
      </Container>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="border-y border-brand-light-grey bg-brand-off-white py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="The following proposed areas are included for discussion and confirmation. They are not presented as established company offerings."
            eyebrow="Services"
            title="Service areas to be confirmed"
          />
          <TextLink href="/services">View service framework</TextLink>
        </div>
        <div className="mt-12 grid border-t border-brand-light-grey sm:grid-cols-2 lg:grid-cols-3">
          {proposedServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal delay={index * 0.04} key={service.title}>
                <article className="group min-h-58 border-b border-brand-light-grey px-0 py-8 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+1)]:pr-8 lg:[&:nth-child(3n+2)]:border-r lg:[&:nth-child(3n+2)]:px-8 lg:[&:nth-child(3n)]:pl-8">
                  <div className="flex items-start justify-between gap-5">
                    <Icon aria-hidden="true" className="text-brand-gold" size={25} strokeWidth={1.5} />
                    <span className="text-xs font-bold text-brand-gold/80">0{index + 1}</span>
                  </div>
                  <h3 className="mt-12 max-w-56 text-xl font-bold tracking-tight text-brand-dark">{service.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-brand-body">
                    Proposed service area — scope and availability to be confirmed.
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ApproachSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <Reveal>
          <SectionHeading
            description="A proposed framework for discussing how Eagle Masterpiece Limited may engage with business challenges and opportunities."
            eyebrow="Our approach"
            title="Grounded in context. Directed toward what matters next."
          />
          <p className="mt-9 text-sm leading-7 text-brand-body">
            The approach below is editable placeholder content until the company&apos;s official method and process are confirmed.
          </p>
        </Reveal>
        <div className="divide-y divide-brand-light-grey border-y border-brand-light-grey">
          {proposedApproach.map((step, index) => (
            <Reveal delay={index * 0.08} key={step.number}>
              <article className="grid gap-5 py-7 sm:grid-cols-[4rem_1fr_auto] sm:items-start sm:gap-7 sm:py-9">
                <span className="font-display text-2xl text-brand-gold">{step.number}</span>
                <div>
                  <h3 className="text-xl font-bold text-brand-dark">{step.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-brand-body">{step.description}</p>
                </div>
                <MoveRight aria-hidden="true" className="hidden text-brand-gold sm:block" size={21} strokeWidth={1.5} />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="bg-brand-navy py-20 text-white sm:py-28 lg:py-32">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <div className="relative aspect-[5/4] overflow-hidden">
            <AppImage
              alt="People joining hands in a community setting"
              className="size-full object-cover"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              src={homepageContent.impactImage}
            />
            <div className="absolute inset-0 bg-brand-navy/25" />
            <div className="absolute bottom-0 left-0 bg-brand-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-dark">
              Social-enterprise orientation
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Our impact</p>
          <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
            Commercial thinking with room for wider purpose.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-200">
            Eagle Masterpiece Limited&apos;s social-enterprise orientation is an important part of its public story. Initiatives, partners, beneficiaries and outcomes will be published only when confirmed by the company.
          </p>
          <div className="mt-8">
            <Link className="group inline-flex items-center gap-2 text-sm font-bold text-brand-gold transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold" href="/impact">
              Explore our impact <ArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={16} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="A publication-ready area for approved project stories and case studies. No project details are shown until they have been verified."
            eyebrow="Featured projects"
            title="Work to be shared with context"
          />
          <TextLink href="/projects">View all projects</TextLink>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-7">
          {placeholderProjects.map((project, index) => (
            <Reveal delay={index * 0.1} key={`${project.category}-${index}`}>
              <article className="group relative isolate min-h-80 overflow-hidden bg-brand-secondary-navy p-7 text-white sm:p-9">
                <div aria-hidden="true" className="absolute inset-0 opacity-50 [background-image:linear-gradient(135deg,transparent_0,transparent_42%,rgba(198,161,91,0.45)_42%,rgba(198,161,91,0.45)_43%,transparent_43%,transparent_100%)]" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="w-fit border border-brand-gold/60 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                    {project.category}
                  </span>
                  <div>
                    <h3 className="max-w-sm font-display text-3xl leading-tight">{project.title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-slate-200">
                      Project information will appear here once it has been approved for publication.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function InsightsSection() {
  return (
    <section className="border-y border-brand-light-grey bg-brand-off-white py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="A dynamic space for approved articles, perspectives and company news from the editorial system."
            eyebrow="Insights"
            title="A place for considered perspectives"
          />
          <TextLink href="/insights">Visit insights</TextLink>
        </div>
        <div className="mt-12 border-t border-brand-light-grey">
          {placeholderInsights.map((item, index) => (
            <Reveal delay={index * 0.06} key={item}>
              <article className="grid gap-5 border-b border-brand-light-grey py-6 sm:grid-cols-[6rem_1fr_auto] sm:items-center sm:gap-8 sm:py-8">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Coming soon</span>
                <h3 className="font-display text-2xl leading-tight text-brand-dark sm:text-3xl">{item}</h3>
                <ArrowUpRight aria-hidden="true" className="text-brand-gold" size={21} strokeWidth={1.5} />
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal className="relative overflow-hidden bg-brand-navy px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div aria-hidden="true" className="absolute right-0 top-0 size-52 translate-x-1/3 -translate-y-1/3 rounded-full border border-brand-gold/50" />
          <div aria-hidden="true" className="absolute bottom-0 right-24 size-20 translate-y-1/2 border border-brand-gold/30" />
          <div className="relative grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Start a conversation</p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
                Enquiries, partnerships and consultations begin here.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200">
                Contact details and enquiry handling will be managed through the website once they are confirmed.
              </p>
            </div>
            <ButtonLink className="w-full bg-brand-gold text-brand-dark hover:bg-[#d5b574] sm:w-auto" href="/contact">
              Contact us <ArrowRight aria-hidden="true" size={17} />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
