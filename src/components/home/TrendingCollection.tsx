import { Link } from "@tanstack/react-router";
import { products } from "@/data/catalog";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "lucide-react";

export function TrendingCollection() {
  const trending = products.filter(p => p.isTrending).slice(0, 2);

  return (
    <section className="py-24 lg:py-32 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-16 max-w-2xl">
          <p className="eyebrow text-primary mb-3">Editor's Edit</p>
          <h2 className="font-display text-4xl lg:text-6xl">Trending Collections</h2>
          <p className="mt-4 text-muted-foreground">The pieces our atelier can't keep on the shelf.</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10">
          {trending.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <Link to="/product/$slug" params={{ slug: p.slug }} className="group block">
                <div className={`relative ${i === 0 ? "aspect-[5/6]" : "aspect-[5/6] lg:mt-24"} overflow-hidden bg-background`}>
                  <img src={p.images[0]} alt={p.name} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p className="eyebrow text-muted-foreground capitalize">{p.category.replace("-", " ")}</p>
                    <h3 className="font-display text-3xl mt-2 group-hover:text-primary transition-colors">{p.name}</h3>
                  </div>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}