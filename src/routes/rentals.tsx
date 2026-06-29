import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { whatsappLink } from "@/lib/site";
import rentalChairs from "@/assets/rental-chairs.jpg";
import rentalFlowerwall from "@/assets/rental-flowerwall.jpg";
import rentalLed from "@/assets/rental-led.jpg";
import rentalChampagne from "@/assets/rental-champagne.jpg";
import serviceBalloons from "@/assets/service-balloons.jpg";
import galleryBalloon from "@/assets/gallery-balloon.jpg";
import galleryBridal from "@/assets/gallery-bridal.jpg";
import galleryInstallation from "@/assets/gallery-installation.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/rentals")({
  component: RentalsPage,
});

const items = [
  {
    img: rentalChairs,
    category: "Seating",
    name: "Gold Throne Chairs",
    price: "From ₦45,000 / pair",
  },
  {
    img: rentalChairs,
    category: "Seating",
    name: "Chiavari & Tiffany Chairs",
    price: "From ₦2,500 / chair",
  },
  {
    img: rentalFlowerwall,
    category: "Backdrops",
    name: "Premium Flower Walls",
    price: "From ₦150,000",
  },
  {
    img: rentalFlowerwall,
    category: "Backdrops",
    name: "Round Floral Arches",
    price: "From ₦180,000",
  },
  {
    img: rentalLed,
    category: "LED & Lighting",
    name: "LED Marquee Numbers",
    price: "From ₦35,000 / digit",
  },
  {
    img: rentalLed,
    category: "LED & Lighting",
    name: "Custom Marquee Letters",
    price: "From ₦25,000 / letter",
  },
  {
    img: rentalChampagne,
    category: "Bars & Stands",
    name: "Champagne Walls",
    price: "From ₦120,000",
  },
  {
    img: rentalChampagne,
    category: "Bars & Stands",
    name: "Tiered Dessert Stands",
    price: "From ₦18,000",
  },
  {
    img: serviceBalloons,
    category: "Balloon",
    name: "Balloon Frames & Bases",
    price: "From ₦15,000",
  },
  {
    img: galleryBalloon,
    category: "Balloon",
    name: "Sculptural Balloon Arches",
    price: "From ₦60,000",
  },
  { img: galleryBridal, category: "Tableware", name: "Centrepieces & Vases", price: "From ₦8,000" },
  {
    img: galleryInstallation,
    category: "Canopies",
    name: "Pyramid Tents & Canopies",
    price: "Inquire",
  },
];

const categories = [
  "All",
  "Seating",
  "Backdrops",
  "LED & Lighting",
  "Bars & Stands",
  "Balloon",
  "Tableware",
  "Canopies",
] as const;

function RentalsPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      <Helmet>
        <title>Rental Equipment Wonder Atelier · Event Decor Rentals Abuja</title>
        <meta
          name="description"
          content="Premium event rentals in Abuja: throne chairs, flower walls, LED letters, champagne walls, backdrops, lighting and more. Trusted by planners and vendors."
        />
        <meta property="og:title" content="Event Decoration Rentals · Wonder Atelier" />
        <meta
          property="og:description"
          content="Abuja's most exclusive rental inventory for planners and event vendors."
        />
        <meta property="og:url" content="/rentals" />
        <link rel="canonical" href="/rentals" />
      </Helmet>
      <PageHeader
        kicker="Rentals & Vendor Hire"
        title="The Wonder Atelier Rental Collection."
        subtitle="Abuja's most exclusive inventory of event equipment — available to planners, vendors, and individual hosts."
      />

      {/* Vendor support banner */}
      <section className="bg-charcoal text-cream py-8">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-sm md:text-base">
            <span className="text-gold font-semibold">Vendor partner?</span> Ask about our trade
            pricing, delivery, and setup-included packages.
          </p>
          <a
            href={whatsappLink(
              "Hello Wonder Atelier, I'm a vendor interested in your trade rental pricing.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-cream px-6 py-3 text-[11px] uppercase tracking-[0.22em] font-semibold"
          >
            Vendor Inquiry
          </a>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] border transition-colors ${
                  active === c
                    ? "bg-charcoal text-cream border-charcoal"
                    : "border-charcoal/20 hover:border-gold hover:text-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((it, idx) => (
              <div key={idx} className="group">
                <div className="aspect-4/5 overflow-hidden mb-5 bg-blush/30">
                  <img
                    src={it.img}
                    alt={it.name}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
                      {it.category}
                    </span>
                    <h3 className="text-xl font-serif mt-1">{it.name}</h3>
                    <p className="text-sm text-charcoal/55 mt-1">{it.price}</p>
                  </div>
                  <a
                    href={whatsappLink(
                      `Hello Wonder Atelier, I'd like to check availability for: ${it.name}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[10px] uppercase tracking-[0.22em] border border-charcoal/30 px-3 py-2 hover:bg-charcoal hover:text-cream transition-colors"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="py-20 bg-blush/30">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
              Rental Inquiry
            </span>
            <h2 className="text-4xl md:text-5xl font-serif">Check availability for your date.</h2>
          </div>
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white p-8 md:p-10 border border-gold/20"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(
                whatsappLink("Hello Wonder Atelier, I'd like to submit a rental inquiry."),
                "_blank",
              );
            }}
          >
            <Field label="Your Name" name="name" />
            <Field label="Phone / WhatsApp" name="phone" type="tel" />
            <Field label="Event Date" name="date" type="date" />
            <Field label="Venue" name="venue" />
            <div className="md:col-span-2">
              <Field
                label="Items Needed"
                name="items"
                placeholder="e.g. Flower wall, 10 throne chairs, LED numbers 2 & 5"
              />
            </div>
            <div className="md:col-span-2">
              <button className="w-full bg-charcoal text-cream px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-gold transition-colors">
                Submit Inquiry
              </button>
            </div>
          </form>
          <p className="text-center text-xs text-charcoal/50 mt-4">
            Prefer to chat?{" "}
            <Link to="/contact" className="underline text-gold">
              Contact us directly
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/50 font-semibold">
        {label}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full bg-transparent border-b border-charcoal/20 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
      />
    </label>
  );
}
