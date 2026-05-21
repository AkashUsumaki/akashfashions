import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { products, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewDialog } from "@/components/product/QuickViewDialog";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";

export function FeaturedProducts() {
  const featured = products.filter(p => p.isFeatured).slice(0, 4);
  const [quick, setQuick] = useState<Product | null>(null);

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex items-end justify-between mb-12 lg:mb-16">
          <div>
            <p className="eyebrow text-primary mb-3">Curated Selection</p>
            <h2 className="font-display text-4xl lg:text-6xl">Featured Pieces</h2>
          </div>
          <Link to="/shop" className="hidden lg:inline-flex items-center gap-2 eyebrow text-foreground hover:text-primary transition-colors">
            View All <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onQuickView={setQuick} />
          ))}
        </div>
      </div>
      <QuickViewDialog product={quick} onClose={() => setQuick(null)} />
    </section>
  );
}