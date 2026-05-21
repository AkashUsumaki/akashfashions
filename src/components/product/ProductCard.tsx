import * as React from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { formatPrice, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

interface Props {
  product: Product;
  onQuickView?: (p: Product) => void;
  index?: number;
}

export function ProductCard({ product, onQuickView, index = 0 }: Props) {
  const { inWishlist, toggleWishlist } = useStore();
  const isWish = inWishlist(product.id);
  const [hovered, setHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className="group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <img
            src={product.images[0]} alt={product.name} loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${hovered && product.images[1] ? "opacity-0 scale-105" : "opacity-100 scale-100"}`}
          />
          {product.images[1] && (
            <img
              src={product.images[1]} alt="" loading="lazy" aria-hidden
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${hovered ? "opacity-100 scale-100" : "opacity-0 scale-110"}`}
            />
          )}

          {product.badge && (
            <span className="absolute top-3 left-3 eyebrow bg-background/95 px-2 py-1 backdrop-blur">
              {product.badge}
            </span>
          )}

          <button
            aria-label="Wishlist"
            onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
            className="absolute top-3 right-3 h-9 w-9 grid place-items-center bg-background/90 backdrop-blur rounded-sm hover:bg-background transition-colors"
          >
            <Heart className={`h-4 w-4 transition-colors ${isWish ? "fill-primary text-primary" : ""}`} />
          </button>

          {onQuickView && (
            <div className={`absolute inset-x-3 bottom-3 transition-all duration-500 ${hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
              <button
                onClick={(e) => { e.preventDefault(); onQuickView(product); }}
                className="w-full bg-background/95 backdrop-blur eyebrow py-3 hover:bg-foreground hover:text-background transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="h-3 w-3" /> Quick View
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 space-y-1">
          <p className="eyebrow text-muted-foreground capitalize">{product.category.replace("-", " ")}</p>
          <h3 className="font-display text-lg leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-sm font-medium">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <span className="text-xs text-muted-foreground line-through">{formatPrice(product.comparePrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}