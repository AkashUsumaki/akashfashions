import { Link } from "@tanstack/react-router";
import { categories } from "@/data/catalog";
import { Reveal } from "@/components/Reveal";
import { motion } from "framer-motion";

export function CategoryGrid() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow text-primary mb-3">The House</p>
          <h2 className="font-display text-4xl lg:text-6xl">Shop by Category</h2>
          <p className="mt-4 text-muted-foreground">Ten houses of craft, one wardrobe of intention.</p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
          {categories.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/category/$slug" params={{ slug: c.slug }} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img src={c.image} alt={c.name} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5 text-background">
                    <p className="eyebrow text-background/70 mb-1">{c.tagline}</p>
                    <h3 className="font-display text-2xl lg:text-3xl">{c.name}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}