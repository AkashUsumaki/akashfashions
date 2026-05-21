import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Akash Fashions" },
      { name: "description", content: "Get in touch with the Akash Fashions atelier in Mumbai. Personal styling, custom orders, press." },
      { property: "og:title", content: "Contact — Akash Fashions" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(1000),
});

function ContactPage() {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ name: fd.get("name"), email: fd.get("email"), message: fd.get("message") });
    if (!parsed.success) {
      setErrors(parsed.error.issues.map(i => i.message));
      return;
    }
    setErrors([]);
    setDone(true);
  };

  return (
    <div>
      <PageHeader eyebrow="In Touch" title="Contact Us" subtitle="Speak to our atelier. We reply within one business day." />
      <div className="mx-auto max-w-6xl px-6 lg:px-10 pb-24 grid lg:grid-cols-2 gap-16">
        <div className="space-y-10">
          {[
            { Icon: MapPin, h: "Atelier", p: "12 Crescent Road, Bandra West, Mumbai 400050, India" },
            { Icon: Phone, h: "Phone", p: "+91 99999 99999" },
            { Icon: Mail, h: "Email", p: "atelier@akashfashions.example" },
            { Icon: MessageCircle, h: "WhatsApp", p: "Tap the green button to chat with a stylist." },
          ].map(({ Icon, h, p }) => (
            <div key={h} className="flex gap-4">
              <div className="h-12 w-12 grid place-items-center border border-border shrink-0"><Icon className="h-5 w-5 text-primary" /></div>
              <div>
                <p className="eyebrow mb-1">{h}</p>
                <p className="text-muted-foreground">{p}</p>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="space-y-5">
          {done ? (
            <div className="border border-primary p-8 text-center">
              <Check className="h-10 w-10 text-primary mx-auto mb-4" />
              <p className="font-display text-2xl mb-2">Message received.</p>
              <p className="text-muted-foreground text-sm">We'll be in touch within one business day.</p>
            </div>
          ) : (
            <>
              <div>
                <label className="eyebrow block mb-2">Name</label>
                <input name="name" required maxLength={100} className="w-full border border-border bg-background px-4 py-3 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="eyebrow block mb-2">Email</label>
                <input name="email" type="email" required maxLength={255} className="w-full border border-border bg-background px-4 py-3 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="eyebrow block mb-2">Message</label>
                <textarea name="message" required maxLength={1000} rows={6} className="w-full border border-border bg-background px-4 py-3 focus:border-primary outline-none resize-none" />
              </div>
              {errors.length > 0 && (
                <ul className="text-sm text-destructive list-disc list-inside">{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
              )}
              <button type="submit" className="bg-foreground text-background eyebrow px-8 py-4 hover:bg-primary transition-colors">Send Message</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}