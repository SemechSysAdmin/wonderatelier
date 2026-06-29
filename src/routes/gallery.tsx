import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { whatsappLink } from "@/lib/site";
import heroWedding from "@/assets/hero-wedding.jpg";
import galleryBirthday from "@/assets/gallery-birthday.jpg";
import galleryBridal from "@/assets/gallery-bridal.jpg";
import galleryCorporate from "@/assets/gallery-corporate.jpg";
import galleryCeremony from "@/assets/gallery-ceremony.jpg";
import galleryBalloon from "@/assets/gallery-balloon.jpg";
import galleryBabyshower from "@/assets/gallery-babyshower.jpg";
import galleryInstallation from "@/assets/gallery-installation.jpg";
import serviceFloral from "@/assets/service-floral.jpg";
import serviceProposal from "@/assets/service-proposal.jpg";
import serviceBalloons from "@/assets/service-balloons.jpg";
import rentalFlowerwall from "@/assets/rental-flowerwall.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
});

type Category =
  | "All"
  | "Weddings"
  | "Birthdays"
  | "Bridal Showers"
  | "Baby Showers"
  | "Corporate"
  | "Balloon"
  | "Floral";

const items: { img: string; category: Exclude<Category, "All">; title: string }[] = [
  { img: heroWedding, category: "Weddings", title: "Garden Romance" },
  { img: galleryCeremony, category: "Weddings", title: "White Rose Ceremony" },
  { img: galleryInstallation, category: "Floral", title: "Ceiling Garden" },
  { img: galleryBirthday, category: "Birthdays", title: "Blush & Gold Sweet 16" },
  { img: galleryBridal, category: "Bridal Showers", title: "Brunch in Bloom" },
  { img: galleryCorporate, category: "Corporate", title: "Brand Gala Night" },
  { img: galleryBalloon, category: "Balloon", title: "Cloud Nine Installation" },
  { img: galleryBabyshower, category: "Baby Showers", title: "Sweet Pink Soirée" },
  { img: serviceFloral, category: "Floral", title: "Orchid Centrepiece" },
  { img: serviceProposal, category: "Birthdays", title: "Marry Me Rooftop" },
  { img: serviceBalloons, category: "Balloon", title: "Cotton Candy Clouds" },
  { img: rentalFlowerwall, category: "Floral", title: "Blush Rose Wall" },
];

const categories: Category[] = [
  "All",
  "Weddings",
  "Birthdays",
  "Bridal Showers",
  "Baby Showers",
  "Corporate",
  "Balloon",
  "Floral",
];

function GalleryPage() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      <Helmet>
        <title>Event Gallery Wonder Atelier · Weddings, Birthdays & More</title>
        <meta
          name="description"
          content="Browse our portfolio of luxury weddings, birthdays, baby showers, corporate events and floral installations across Abuja."
        />
        <meta property="og:title" content="Wonder Atelier · Event Gallery" />
        <meta
          property="og:description"
          content="A portfolio of unforgettable events styled by Wonder Atelier."
        />
        <meta property="og:url" content="/gallery" />
        <link rel="canonical" href="/gallery" />
      </Helmet>
      <PageHeader
        kicker="Portfolio"
        title="Every event, a love letter."
        subtitle="A curated look at celebrations we've had the honour of designing."
      />

      <section className="py-12 sticky top-20 bg-cream/85 backdrop-blur-md z-30 border-b border-gold/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap gap-2 justify-center">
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
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 md:gap-4 [column-fill:balance]">
            {filtered.map((it, idx) => (
              <div
                key={idx}
                className="mb-3 md:mb-4 break-inside-avoid relative group overflow-hidden"
              >
                <img
                  src={it.img}
                  alt={it.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-end p-5">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-cream">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
                      {it.category}
                    </span>
                    <h3 className="font-serif text-xl mt-1 mb-3">{it.title}</h3>
                    <a
                      href={whatsappLink(
                        `Hello Wonder Atelier, I'd love to recreate "${it.title}" for my event.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-gold text-cream px-4 py-2 text-[10px] uppercase tracking-[0.22em] font-semibold"
                    >
                      Recreate This Setup
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
