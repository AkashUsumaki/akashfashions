import { useState, useEffect } from "react";
import { Reveal } from "@/components/Reveal";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { name: "Rohan Mehta", role: "Founder, Atlas Capital", text: "I've worn my Akash overcoat through five winters. Still looks like the day it arrived. That, to me, is the definition of value." },
  { name: "Aditya Sharma", role: "Architect", text: "The fit is impeccable, the fabric is honest, the service is rare. Akash has quietly become my entire wardrobe." },
  { name: "Vikram Iyer", role: "Editor, The Independent", text: "There's a quietness to Akash Fashions that I love — no logos, no noise, just clothes that feel made for me." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI(x => (x + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
        <Reveal>
          <Quote className="h-10 w-10 text-primary mx-auto mb-8" />
          <div className="relative min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-relaxed italic text-foreground">
                  "{testimonials[i].text}"
                </p>
                <div className="mt-10">
                  <p className="font-medium">{testimonials[i].name}</p>
                  <p className="eyebrow text-muted-foreground mt-1">{testimonials[i].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-2 mt-10">
            {testimonials.map((_, j) => (
              <button key={j} aria-label={`Testimonial ${j+1}`} onClick={() => setI(j)}
                className={`h-1 transition-all ${j === i ? "bg-primary w-8" : "bg-border w-4"}`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}