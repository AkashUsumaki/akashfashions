import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { products, formatPrice } from "@/data/catalog";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Your Bag — Akash Fashions" }, { name: "robots", content: "noindex" }] }),
});

function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <div>
        <PageHeader eyebrow="Your Bag" title="Your bag is empty" subtitle="Begin with our most-loved pieces." />
        <div className="text-center pb-32">
          <Link to="/shop" className="inline-flex items-center gap-2 bg-foreground text-background eyebrow px-8 py-4 hover:bg-primary transition-colors">
            <ShoppingBag className="h-4 w-4" /> Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Checkout" title="Your Bag" />
      <div className="mx-auto max-w-6xl px-6 lg:px-10 pb-24 grid lg:grid-cols-[1fr_360px] gap-12">
        <div className="divide-y divide-border">
          {cart.map(item => {
            const p = products.find(pr => pr.id === item.productId);
            if (!p) return null;
            return (
              <div key={`${item.productId}-${item.size}`} className="flex gap-4 lg:gap-6 py-6">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="shrink-0 w-24 h-32 lg:w-32 lg:h-40 bg-muted overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="eyebrow text-muted-foreground capitalize">{p.category.replace("-", " ")}</p>
                      <Link to="/product/$slug" params={{ slug: p.slug }} className="font-display text-xl mt-1 hover:text-primary">{p.name}</Link>
                      <p className="text-sm text-muted-foreground mt-1">Size: {item.size}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.productId, item.size)} aria-label="Remove" className="text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center border border-border">
                      <button onClick={() => updateQty(item.productId, item.size, item.qty - 1)} className="h-9 w-9 grid place-items-center hover:bg-accent"><Minus className="h-3 w-3" /></button>
                      <span className="w-10 text-center text-sm tabular-nums">{item.qty}</span>
                      <button onClick={() => updateQty(item.productId, item.size, item.qty + 1)} className="h-9 w-9 grid place-items-center hover:bg-accent"><Plus className="h-3 w-3" /></button>
                    </div>
                    <p className="font-medium">{formatPrice(p.price * item.qty)}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <button onClick={clearCart} className="mt-4 text-sm text-muted-foreground hover:text-destructive">Clear bag</button>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-border p-6 lg:p-8 bg-card">
            <h2 className="font-display text-2xl mb-6">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{cartTotal > 5000 ? "Free" : formatPrice(299)}</span></div>
              <div className="flex justify-between pt-3 border-t border-border font-medium text-base"><span>Total</span><span>{formatPrice(cartTotal + (cartTotal > 5000 ? 0 : 299))}</span></div>
            </div>
            <button className="mt-6 w-full bg-foreground text-background eyebrow py-4 hover:bg-primary transition-colors">Secure Checkout</button>
            <p className="mt-4 text-xs text-muted-foreground text-center">Checkout integration coming in Phase 3</p>
          </div>
        </aside>
      </div>
    </div>
  );
}