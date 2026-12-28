import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="bg-brand-off-white py-20 sm:py-28 lg:py-36">
      <Container className="max-w-3xl text-center">
        <div className="glass-panel rounded-[1.75rem] px-6 py-12 reveal-up sm:px-10">
          <p className="font-display text-7xl text-brand-gold sm:text-8xl">404</p>
          <h1 className="mt-5 font-display text-4xl text-brand-dark sm:text-5xl">This page is not available.</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-brand-body">The page may have moved, or the content may not yet be ready for publication.</p>
          <Link className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold" href="/"><ArrowLeft aria-hidden="true" size={16}/>Return home</Link>
        </div>
      </Container>
    </section>
  );
}
