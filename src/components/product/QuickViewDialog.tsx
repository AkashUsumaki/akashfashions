import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { formatPrice, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

export function QuickViewDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const [size, setSize] = React.useState<string>("");

  React.useEffect(() => {
    if (product) setSize(product.sizes[0] ?? "");
    document.body.style.overflow = product ? "hidden" : "";
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-background w-full max-w-4xl grid md:grid-cols-2 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/5] bg-muted">
              <img src={product.images[0]} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="p-8 lg:p-10 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <span className="eyebrow text-muted-foreground capitalize">{product.category.replace("-", " ")}</span>
                <button onClick={onClose} aria-label="Close" className="p-1 hover:bg-accent rounded-sm">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl mb-3">{product.name}</h2>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-xl">{formatPrice(product.price)}</span>
                {product.comparePrice && <span className="text-sm text-muted-foreground line-through">{formatPrice(product.comparePrice)}</span>}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{product.description}</p>

              <div className="mb-6">
                <p className="eyebrow mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSize(s)}
                      className={`min-w-12 h-10 px-3 border text-sm transition-colors ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => { addToCart(product.id, size); onClose(); }}
                  className="flex-1 bg-foreground text-background eyebrow py-4 hover:bg-primary transition-colors"
                >Add to Bag</button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Wishlist"
                  className="h-12 w-12 grid place-items-center border border-border hover:border-primary transition-colors"
                >
                  <Heart className={`h-4 w-4 ${inWishlist(product.id) ? "fill-primary text-primary" : ""}`} />
                </button>
              </div>
              <Link to="/product/$slug" params={{ slug: product.slug }} onClick={onClose}
                className="mt-4 text-center text-sm text-muted-foreground hover:text-primary underline underline-offset-4">
                View full details
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}