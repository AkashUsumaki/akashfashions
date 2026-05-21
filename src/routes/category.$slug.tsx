import { useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { categoryMap, products, type Product, type CategorySlug } from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewDialog } from "@/components/product/QuickViewDialog";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const cat = categoryMap[params.slug as CategorySlug];
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ params }) => {
    const cat = categoryMap[params.slug as CategorySlug];
    const name = cat?.name ?? "Category";
    return {
      meta: [
        { title: `${name} — Akash Fashions` },
        { name: "description", content: `Shop premium men's ${name.toLowerCase()} from Akash Fashions.` },
        { property: "og:title", content: `${name} — Akash Fashions` },
        { property: "og:image", content: cat?.image },
      ],
      links: [{ rel: "canonical", href: `/category/${params.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 text-center">
      <h1 className="font-display text-5xl mb-4">Category not found</h1>
      <Link to="/shop" className="eyebrow text-primary">Back to shop</Link>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const list = products.filter(p => p.category === cat.slug);
  const [quick, setQuick] = useState<Product | null>(null);

  return (
    <div>
      <section className="relative pt-32 lg:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-muted">
          <img src={cat.image} alt="" aria-hidden className="h-full w-full object-cover opacity-30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 text-center">
          <p className="eyebrow text-primary mb-4">{cat.tagline}</p>
          <h1 className="font-display text-6xl lg:text-8xl">{cat.name}</h1>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
          {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={setQuick} />)}
        </div>
      </div>
      <QuickViewDialog product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}