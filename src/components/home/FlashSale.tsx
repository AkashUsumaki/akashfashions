import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { products, formatPrice } from "@/data/catalog";
import { Reveal } from "@/components/Reveal";

function useCountdown(targetMs: number) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, targetMs - now);
  return {
    h: Math.floor(diff / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export function FlashSale() {
  const sale = products.filter(p => p.isFlashSale).slice(0, 3);
  const [target] = useState(() => Date.now() + 1000 * 60 * 60 * 23);
  const { h, m, s } = useCountdown(target);

  return (
    <section className="py-24 lg:py-32 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow text-primary mb-3">48 Hours Only</p>
            <h2 className="font-display text-4xl lg:text-6xl text-background">Private Flash Sale</h2>
          </div>
          <div className="flex items-center gap-2 font-display text-3xl lg:text-5xl">
            {[["H", h], ["M", m], ["S", s]].map(([l, v], i, arr) => (
              <div key={l} className="flex items-center gap-2">
                <div className="text-center">
                  <div className="tabular-nums">{String(v).padStart(2, "0")}</div>
                  <div className="eyebrow text-background/60 text-[10px]">{l}</div>
                </div>
                {i < arr.length - 1 && <span className="text-primary">:</span>}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {sale.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link to="/product/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-background/10 relative">
                  <img src={p.images[0]} alt={p.name} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {p.comparePrice && (
                    <span className="absolute top-3 left-3 eyebrow bg-primary text-primary-foreground px-2 py-1">
                      −{Math.round((1 - p.price / p.comparePrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-xl">{p.name}</h3>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-primary">{formatPrice(p.price)}</span>
                    {p.comparePrice && <span className="text-sm text-background/50 line-through">{formatPrice(p.comparePrice)}</span>}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}