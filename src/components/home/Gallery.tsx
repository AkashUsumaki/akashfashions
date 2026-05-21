import { Reveal } from "@/components/Reveal";
import { motion } from "framer-motion";
import { galleryImages } from "@/data/catalog";
import { Instagram } from "lucide-react";

export function Gallery() {
  const imgs = galleryImages.slice(0, 9);
  return (
    <section className="py-24 lg:py-32 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="text-center mb-12">
          <p className="eyebrow text-primary mb-3 flex items-center justify-center gap-2">
            <Instagram className="h-3 w-3" /> @akashfashions
          </p>
          <h2 className="font-display text-4xl lg:text-6xl">Worn by Our World</h2>
        </Reveal>
        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-2 lg:gap-3">
          {imgs.map((img, i) => (
            <motion.a
              key={i} href="#"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.5 }}
              className={`group relative aspect-square overflow-hidden bg-background ${i % 5 === 0 ? "md:row-span-2 md:aspect-[1/2]" : ""}`}
            >
              <img src={img} alt="" loading="lazy" aria-hidden
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors grid place-items-center">
                <Instagram className="h-6 w-6 text-background opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}