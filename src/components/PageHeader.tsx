export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <header className="pt-32 lg:pt-40 pb-12 lg:pb-16 mx-auto max-w-7xl px-6 lg:px-10 text-center">
      {eyebrow && <p className="eyebrow text-primary mb-4">{eyebrow}</p>}
      <h1 className="font-display text-5xl lg:text-7xl">{title}</h1>
      {subtitle && <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">{subtitle}</p>}
    </header>
  );
}