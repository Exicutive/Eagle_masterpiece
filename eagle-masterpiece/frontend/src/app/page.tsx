import { Container } from "@/components/ui/container";

/**
 * Intentional Phase 2 placeholder. Individual public page content is added in
 * subsequent phases; this only makes the shared application shell visible.
 */
export default function Home() {
  return (
    <section className="bg-brand-off-white py-20 sm:py-28 lg:py-36">
      <Container>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          Corporate website foundation
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] text-brand-dark sm:text-6xl lg:text-7xl">
          Eagle Masterpiece Limited
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-brand-body">
          Shared navigation, typography, component standards and responsive layout are now in place.
        </p>
      </Container>
    </section>
  );
}
