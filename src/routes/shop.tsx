import { useState, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { products, categories, type Product, type CategorySlug } from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewDialog } from "@/components/product/QuickViewDialog";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/shop")({
  component: ShopPage,
  head: () => ({
    meta: [
      { title: "Shop All — Akash Fashions" },
      { name: "description", content: "Browse the full Akash Fashions men's collection — shirts, jackets, watches, shoes, accessories." },
      { property: "og:title", content: "Shop All — Akash Fashions" },
      { property: "og:description", content: "Browse the full Akash Fashions men's collection." },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
});

type Sort = "featured" | "price-asc" | "price-desc" | "newest";

function ShopPage() {
  const [cat, setCat] = useState<CategorySlug | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [quick, setQuick] = useState<Product | null>(null);

  const list = useMemo(() => {
    let l = [...products];
    if (cat !== "all") l = l.filter(p => p.category === cat);
    l = l.filter(p => p.price <= maxPrice);
    if (sort === "price-asc") l.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l.sort((a, b) => b.price - a.price);
    if (sort === "newest") l.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    return l;
  }, [cat, sort, maxPrice]);

  return (
    <div>
      <PageHeader eyebrow="The Collection" title="Shop All" subtitle="Every piece in the Akash Fashions house, refined for the modern gentleman." />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="grid lg:grid-cols-[260px_1fr] gap-10 lg:gap-16">
          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <div>
              <p className="eyebrow mb-4">Category</p>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCat("all")} className={`hover:text-primary ${cat === "all" ? "text-primary font-medium" : ""}`}>All</button></li>
                {categories.map(c => (
                  <li key={c.slug}><button onClick={() => setCat(c.slug)} className={`hover:text-primary ${cat === c.slug ? "text-primary font-medium" : ""}`}>{c.name}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Max price ₹{maxPrice.toLocaleString()}</p>
              <input type="range" min={1000} max={30000} step={500} value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-primary" />
            </div>
            <div>
              <p className="eyebrow mb-4">Sort</p>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}
                className="w-full border border-border bg-background px-3 py-2 text-sm">
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </aside>
          <div>
            <p className="text-sm text-muted-foreground mb-6">{list.length} pieces</p>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
              {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={setQuick} />)}
            </div>
          </div>
        </div>
      </div>
      <QuickViewDialog product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}