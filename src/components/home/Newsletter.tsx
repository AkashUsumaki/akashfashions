import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 text-center">
        <Reveal>
          <p className="eyebrow text-primary-foreground/70 mb-4">The Inner Circle</p>
          <h2 className="font-display text-4xl lg:text-6xl text-primary-foreground">
            First access, always.
          </h2>
          <p className="mt-6 text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Join 12,000 collectors who hear from us first about new drops, private sales,
            and the stories behind the craft.
          </p>
          {done ? (
            <div className="mt-10 inline-flex items-center gap-3 border border-primary-foreground/30 px-6 py-4">
              <Check className="h-5 w-5" /> Thank you — keep an eye on your inbox.
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setDone(true); }}
              className="mt-10 max-w-md mx-auto flex border-b border-primary-foreground"
            >
              <input
                type="email" required value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent py-3 px-1 outline-none placeholder:text-primary-foreground/60 text-primary-foreground"
              />
              <button type="submit" className="eyebrow px-6 hover:opacity-70 transition-opacity">
                Subscribe
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}