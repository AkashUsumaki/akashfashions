import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-background">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={hero} alt="" aria-hidden width={1920} height={1216}
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="eyebrow text-primary mb-6"
          >
            The Winter Collection — 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-foreground"
          >
            Tailored for<br />
            <span className="italic text-primary">a lifetime.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-8 text-lg text-muted-foreground max-w-lg leading-relaxed"
          >
            Premium menswear made in our atelier from the world's finest fabrics —
            engineered to be worn, refined to be remembered.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link to="/shop" className="group inline-flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 eyebrow hover:bg-primary transition-colors">
              Shop The Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/about" className="inline-flex items-center justify-center gap-3 border border-foreground px-8 py-4 eyebrow hover:bg-foreground hover:text-background transition-colors">
              The Atelier
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:block">
        <div className="h-12 w-px bg-foreground/30 mx-auto mb-2 animate-pulse" />
        <p className="eyebrow text-muted-foreground">Scroll</p>
      </div>
    </section>
  );
}