import { useState, useEffect } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Plus, Minus, Star, Ruler, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { productMap, products, formatPrice, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/product/ProductCard";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = productMap[params.slug];
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params }) => {
    const product = productMap[params.slug];
    if (!product) return { meta: [{ title: "Product — Akash Fashions" }] };
    return {
      meta: [
        { title: `${product.name} — Akash Fashions` },
        { name: "description", content: product.description },
        { property: "og:title", content: product.name },
        { property: "og:description", content: product.description },
        { property: "og:type", content: "product" },
        { property: "og:image", content: product.images[0] },
      ],
      links: [{ rel: "canonical", href: `/product/${params.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 text-center">
      <h1 className="font-display text-5xl mb-4">Piece not found</h1>
      <Link to="/shop" className="eyebrow text-primary">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, toggleWishlist, inWishlist, trackRecent, recent } = useStore();
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [showSize, setShowSize] = useState(false);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => { trackRecent(product.id); setActiveImg(0); setQty(1); setSize(product.sizes[0]); }, [product.id]);

  const recommended = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const recentList = recent.map(id => products.find(p => p.id === id)).filter((p): p is Product => !!p && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-24 lg:pt-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <div>
          <div
            className="relative aspect-[4/5] overflow-hidden bg-muted cursor-zoom-in"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <img src={product.images[activeImg]} alt={product.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300"
              style={zoom ? { transform: `scale(1.8)`, transformOrigin: `${zoom.x}% ${zoom.y}%` } : {}}
            />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            {product.images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`aspect-square overflow-hidden border-2 ${activeImg === i ? "border-primary" : "border-transparent"}`}>
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="eyebrow text-primary capitalize">{product.category.replace("-", " ")}</p>
          <h1 className="font-display text-4xl lg:text-5xl mt-3">{product.name}</h1>
          <div className="flex items-center gap-3 mt-4">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-3.5 w-3.5 ${i < Math.round(product.rating) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">{product.rating} · {product.reviewCount} reviews</span>
          </div>
          <div className="flex items-baseline gap-3 mt-6">
            <span className="text-2xl">{formatPrice(product.price)}</span>
            {product.comparePrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(product.comparePrice)}</span>}
          </div>
          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <p className="eyebrow">Size</p>
              <button onClick={() => setShowSize(true)} className="eyebrow text-primary flex items-center gap-1 hover:underline">
                <Ruler className="h-3 w-3" /> Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSize(s)}
                  className={`min-w-12 h-11 px-4 border text-sm transition-colors ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-border">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="h-12 w-12 grid place-items-center hover:bg-accent" aria-label="Decrease"><Minus className="h-3 w-3" /></button>
              <span className="w-12 text-center tabular-nums">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="h-12 w-12 grid place-items-center hover:bg-accent" aria-label="Increase"><Plus className="h-3 w-3" /></button>
            </div>
            <button
              onClick={() => addToCart(product.id, size, qty)}
              className="flex-1 bg-foreground text-background eyebrow py-4 hover:bg-primary transition-colors"
            >Add to Bag — {formatPrice(product.price * qty)}</button>
            <button onClick={() => toggleWishlist(product.id)} aria-label="Wishlist"
              className="h-12 w-12 grid place-items-center border border-border hover:border-primary transition-colors">
              <Heart className={`h-4 w-4 ${inWishlist(product.id) ? "fill-primary text-primary" : ""}`} />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-border text-xs">
            <div className="flex flex-col items-center text-center gap-2"><Truck className="h-5 w-5 text-primary" /><span>Free shipping over ₹5,000</span></div>
            <div className="flex flex-col items-center text-center gap-2"><RotateCcw className="h-5 w-5 text-primary" /><span>30-day returns</span></div>
            <div className="flex flex-col items-center text-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /><span>Lifetime craftsmanship</span></div>
          </div>
        </motion.div>
      </div>

      {/* Recommended */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-32">
        <h2 className="font-display text-3xl lg:text-4xl mb-10">You may also love</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
          {recommended.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {recentList.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 lg:px-10 mt-24">
          <h2 className="font-display text-3xl lg:text-4xl mb-10">Recently viewed</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
            {recentList.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}

      {/* Size Guide */}
      {showSize && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4" onClick={() => setShowSize(false)}>
          <div className="bg-background max-w-lg w-full p-8" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-primary mb-2">Akash Fashions</p>
            <h3 className="font-display text-3xl mb-4">Size Guide</h3>
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border eyebrow text-left"><th className="py-2">Size</th><th>Chest</th><th>Waist</th></tr></thead>
              <tbody>
                {[["XS","34","28"],["S","36","30"],["M","38","32"],["L","40","34"],["XL","42","36"],["XXL","44","38"]].map(r => (
                  <tr key={r[0]} className="border-b border-border/50"><td className="py-3 font-medium">{r[0]}</td><td>{r[1]}"</td><td>{r[2]}"</td></tr>
                ))}
              </tbody>
            </table>
            <button onClick={() => setShowSize(false)} className="mt-6 w-full bg-foreground text-background eyebrow py-3">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}