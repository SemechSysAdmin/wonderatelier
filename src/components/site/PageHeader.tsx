interface PageHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <section className="pt-20 pb-16 md:pt-28 md:pb-24 bg-cream border-b border-gold/15">
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center animate-reveal">
        {kicker && (
          <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-5 block">
            {kicker}
          </span>
        )}
        <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] text-balance">{title}</h1>
        {subtitle && (
          <p className="mt-6 text-lg text-charcoal/60 max-w-2xl mx-auto text-pretty">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
