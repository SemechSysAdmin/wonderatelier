import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";
import logo from "@/assets/logo.jpeg";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/rentals", label: "Rentals" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "bg-cream/85 backdrop-blur-md border-b border-gold/15" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Wonder Atelier"
            className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/40"
          />
          <span className="text-2xl font-serif font-bold tracking-tight">
            WONDER <span className="font-light italic text-gold">ATELIER</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9 text-[11px] uppercase tracking-[0.22em] font-medium">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-charcoal/80 hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/booking"
            className="bg-charcoal text-cream px-6 py-3 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-gold transition-colors"
          >
            Book Your Event
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gold/15 bg-cream">
          <nav className="px-6 py-6 flex flex-col gap-4 text-sm uppercase tracking-[0.2em]">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-1 hover:text-gold"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-2 bg-charcoal text-cream px-6 py-3 text-center text-[11px]"
            >
              Book Your Event
            </Link>
            <span className="text-[10px] text-muted-foreground tracking-widest pt-2">
              {SITE.phoneIntl}
            </span>
          </nav>
        </div>
      )}
    </header>
  );
}
