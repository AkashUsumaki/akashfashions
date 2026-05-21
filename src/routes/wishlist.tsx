import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { products, type Product } from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewDialog } from "@/components/product/QuickViewDialog";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/wishlist")({
  component: WishlistPage,
  head: () => ({ meta: [{ title: "Wishlist — Akash Fashions" }, { name: "robots", content: "noindex" }] }),
});

function WishlistPage() {
  const { wishlist } = useStore();
  const list = wishlist.map(id => products.find(p => p.id === id)).filter((p): p is Product => !!p);
  const [quick, setQuick] = useState<Product | null>(null);

  return (
    <div>
      <PageHeader eyebrow="Saved" title="Your Wishlist" subtitle={`${list.length} ${list.length === 1 ? "piece" : "pieces"} kept for later.`} />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        {list.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-10 w-10 text-muted-foreground mx-auto mb-6" />
            <p className="text-muted-foreground mb-6">Save your favorites to find them here.</p>
            <Link to="/shop" className="inline-flex bg-foreground text-background eyebrow px-8 py-4 hover:bg-primary transition-colors">Browse Collection</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14">
            {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={setQuick} />)}
          </div>
        )}
      </div>
      <QuickViewDialog product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}