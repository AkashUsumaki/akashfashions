import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import brand from "@/assets/brand-story.jpg";
import { ArrowRight } from "lucide-react";

export function BrandStory() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal>
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            <img src={brand} alt="Akash Fashions atelier" loading="lazy"
              className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="eyebrow text-primary mb-4">Since 2015</p>
          <h2 className="font-display text-4xl lg:text-6xl leading-tight">
            The art of dressing,<br />
            <span className="italic text-primary">re-imagined.</span>
          </h2>
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
            Every Akash Fashions piece begins in a single atelier in Mumbai, where master tailors
            cut and finish by hand. We choose only mills with a century of heritage, and we make
            in small runs — because permanence is the new luxury.
          </p>
          <blockquote className="mt-8 pl-6 border-l-2 border-primary font-display text-2xl italic text-foreground">
            "Buy less. Buy better. Wear forever."
          </blockquote>
          <Link to="/about" className="mt-10 inline-flex items-center gap-3 eyebrow text-foreground hover:text-primary transition-colors">
            Discover the Atelier <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}