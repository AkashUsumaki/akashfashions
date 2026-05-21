import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";
import brand from "@/assets/brand-story.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "The Atelier — Akash Fashions" },
      { name: "description", content: "Founded in 2015, Akash Fashions makes premium menswear by hand from a single Mumbai atelier." },
      { property: "og:title", content: "The Atelier — Akash Fashions" },
      { property: "og:description", content: "The story behind Akash Fashions — premium menswear, hand-finished in Mumbai." },
      { property: "og:image", content: brand },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function AboutPage() {
  return (
    <div>
      <PageHeader eyebrow="Est. 2015" title="The Atelier" subtitle="Premium menswear, made by hand from a single Mumbai atelier." />
      <section className="mx-auto max-w-5xl px-6 lg:px-10 pb-24">
        <Reveal className="aspect-[16/10] overflow-hidden bg-muted mb-16">
          <img src={brand} alt="The Akash Fashions atelier" className="h-full w-full object-cover" />
        </Reveal>
        <Reveal className="prose max-w-none">
          <p className="font-display text-3xl lg:text-4xl leading-snug italic text-foreground">
            "We started Akash Fashions because we were tired of clothes that didn't last."
          </p>
          <div className="mt-12 grid lg:grid-cols-2 gap-10 text-muted-foreground leading-relaxed">
            <p>In 2015, a small team of tailors, designers and obsessives opened a single atelier in Mumbai with one rule: make things we'd be proud to pass on. A decade later, we still cut every garment in that same studio.</p>
            <p>Our fabrics come from mills with a century of heritage. Our buttons are turned from mother-of-pearl. Our finishings are done by hand. We don't follow trends — we measure every season in decades.</p>
          </div>
        </Reveal>

        <Reveal className="mt-24 grid md:grid-cols-3 gap-10 text-center">
          {[["A single atelier", "Every piece cut, sewn and finished by the same hands in Mumbai."], ["Heritage mills", "Sourced from European mills with more than 100 years of weaving craft."], ["Made for life", "Designed to be worn for a decade, repaired for another, passed on after that."]].map(([h, p]) => (
            <div key={h}>
              <h3 className="font-display text-2xl mb-3 text-primary">{h}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-24 aspect-[16/9] overflow-hidden">
          <img src={gallery1} alt="" className="h-full w-full object-cover" />
        </Reveal>

        <div className="mt-16 text-center">
          <Link to="/shop" className="inline-flex bg-foreground text-background eyebrow px-8 py-4 hover:bg-primary transition-colors">
            Visit the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}