import { Link } from "@tanstack/react-router";
import { products, formatPrice } from "@/data/catalog";
import { Reveal } from "@/components/Reveal";
import { motion } from "framer-motion";

export function NewArrivals() {
  const arrivals = products.filter(p => p.isNewArrival).slice(0, 8);

  return (
    <section className="py-24 lg:py-32 bg-primary-dark text-background dark:bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow text-platinum/80 mb-3">Just Landed</p>
          <h2 className="font-display text-4xl lg:text-6xl text-background mb-10">New Arrivals</h2>
        </Reveal>
      </div>
      <div className="overflow-x-auto pb-4 scrollbar-none">
        <div className="flex gap-6 px-6 lg:px-10 min-w-min">
          {arrivals.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              className="shrink-0 w-72 md:w-80"
            >
              <Link to="/product/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-background/5">
                  <img src={p.images[0]} alt={p.name} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-4">
                  <p className="eyebrow text-platinum/70 capitalize">{p.category.replace("-", " ")}</p>
                  <h3 className="font-display text-xl mt-1 text-background">{p.name}</h3>
                  <p className="text-sm mt-1 text-background/80">{formatPrice(p.price)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}