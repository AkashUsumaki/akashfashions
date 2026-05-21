import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { products, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewDialog } from "@/components/product/QuickViewDialog";
import { PageHeader } from "@/components/PageHeader";
import { z } from "zod";

const searchSchema = z.object({ q: z.string().optional() });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  component: SearchPage,
  head: () => ({ meta: [{ title: "Search — Akash Fashions" }, { name: "robots", content: "noindex" }] }),
});

function SearchPage() {
  const { q = "" } = Route.useSearch();
  const [quick, setQuick] = useState<Product | null>(null);
  const query = q.toLowerCase().trim();
  const results = query
    ? products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.includes(query) ||
        p.description.toLowerCase().includes(query))
    : [];

  return (
    <div>
      <PageHeader eyebrow="Search" title={q ? `"${q}"` : "Search"} subtitle={query ? `${results.length} pieces found` : "Try searching for shirts, jackets, or watches."} />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
          {results.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={setQuick} />)}
        </div>
      </div>
      <QuickViewDialog product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}