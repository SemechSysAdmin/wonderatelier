import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { whatsappLink } from "@/lib/site";
import serviceBalloons from "@/assets/service-balloons.jpg";
import serviceFloral from "@/assets/service-floral.jpg";
import serviceProposal from "@/assets/service-proposal.jpg";
import galleryCeremony from "@/assets/gallery-ceremony.jpg";
import galleryBirthday from "@/assets/gallery-birthday.jpg";
import galleryCorporate from "@/assets/gallery-corporate.jpg";
import galleryBridal from "@/assets/gallery-bridal.jpg";
import galleryBabyshower from "@/assets/gallery-babyshower.jpg";
import galleryInstallation from "@/assets/gallery-installation.jpg";
import rentalFlowerwall from "@/assets/rental-flowerwall.jpg";
import serviceGiftBasket from "@/assets/service-gift-basket.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

const services = [
  {
    img: serviceGiftBasket,
    title: "Balloon Gift Baskets",
    occasion: "Birthdays · Surprises · Any Celebration",
    highlights: [
      "Personalised bubble balloon with custom message",
      "Curated chocolates, treats & keepsakes",
      "Hand-delivered across Abuja",
    ],
    desc: "Signature bubble-balloon gift baskets — a pink-and-gold surprise filled with chocolates and a custom message, perfect for birthdays, anniversaries, proposals or any moment worth celebrating.",
  },
  {
    img: serviceBalloons,
    title: "Balloon Decorations",
    occasion: "Birthdays · Baby Showers · Brand Events",
    highlights: [
      "Organic garlands & arches",
      "Sculptural columns & ceilings",
      "Customised colour palettes",
    ],
    desc: "Premium latex and chrome balloons hand-built into architectural installations.",
  },
  {
    img: serviceFloral,
    title: "Floral Styling",
    occasion: "Weddings · Galas · Editorial",
    highlights: [
      "Imported & local blooms",
      "Hanging & ceiling installations",
      "Table centrepieces & arrangements",
    ],
    desc: "Living masterpieces from the world&apos;s finest blooms — from peonies to phalaenopsis.",
  },
  {
    img: galleryCeremony,
    title: "Wedding Decorations",
    occasion: "Traditional & White Weddings",
    highlights: [
      "Ceremony arches & aisles",
      "Reception florals & lighting",
      "Bridal couch & high-table styling",
    ],
    desc: "Full-service wedding design from the proposal to the recessional.",
  },
  {
    img: galleryBirthday,
    title: "Birthday Setups",
    occasion: "All Ages · Sweet 16s to Milestones",
    highlights: [
      "LED numbers & marquee letters",
      "Themed dessert tables",
      "Photo-worthy backdrops",
    ],
    desc: "Birthdays styled to feel like the celebration of a lifetime — every year.",
  },
  {
    img: galleryCorporate,
    title: "Corporate Event Styling",
    occasion: "Galas · Launches · Conferences",
    highlights: ["Branded stage design", "Bespoke entrance moments", "End-to-end coordination"],
    desc: "Polished, on-brand environments for brand activations and corporate galas.",
  },
  {
    img: serviceProposal,
    title: "Proposal Setups",
    occasion: "Intimate · Romantic · Cinematic",
    highlights: [
      "Rooftops, gardens & private rooms",
      "Marquee letters & candle paths",
      "Photographer & videographer add-ons",
    ],
    desc: "Picture-perfect proposals planned with discretion and breath-taking detail.",
  },
  {
    img: galleryBabyshower,
    title: "Baby Shower Decor",
    occasion: "Intimate Brunches · Garden Parties",
    highlights: ["Pastel balloon clouds", "Floral arches & sweet tables", "Welcome-baby signage"],
    desc: "Soft, sweet, and styled with the same care as our weddings.",
  },
  {
    img: rentalFlowerwall,
    title: "Luxury Backdrops",
    occasion: "All Events",
    highlights: [
      "Floral walls & green walls",
      "Champagne walls & shimmer panels",
      "Custom signage & monograms",
    ],
    desc: "Statement backdrops engineered to be the most-photographed moment of the night.",
  },
  {
    img: galleryBridal,
    title: "Table Styling",
    occasion: "Bridal Showers · Dinners",
    highlights: [
      "Linen, china & gold cutlery",
      "Place cards & menu printing",
      "Candle and crystal styling",
    ],
    desc: "Editorial-grade tablescapes that turn dinner into ceremony.",
  },
  {
    img: galleryInstallation,
    title: "Full Event Styling",
    occasion: "End-to-End Production",
    highlights: ["Concept, design & execution", "Vendor coordination", "On-day team management"],
    desc: "Hand us the vision — we deliver every petal, light and chair.",
  },
];

function ServicesPage() {
  return (
    <div>
      <Helmet>
        <title>Services Wonder Atelier · Floral, Balloon & Event Styling</title>
        <meta
          name="description"
          content="Balloon decor, floral installations, weddings, birthdays, proposals, baby showers, corporate events, luxury backdrops and full event styling."
        />
        <meta property="og:title" content="Wonder Atelier Services" />
        <meta
          property="og:description"
          content="Bespoke event styling for weddings, birthdays, proposals, corporate galas and more."
        />
        <meta property="og:url" content="/services" />
        <link rel="canonical" href="/services" />
      </Helmet>
      <PageHeader
        kicker="What We Create"
        title="Services for every celebration."
        subtitle="From a single bouquet to a 500-guest gala — every package is bespoke."
      />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24">
          {services.map((s, i) => (
            <div key={s.title} className="grid grid-cols-12 gap-8 lg:gap-16 items-center">
              <div className={`col-span-12 lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="overflow-hidden aspect-4/5">
                  <img
                    src={s.img}
                    alt={s.title}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className={`col-span-12 lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="text-gold font-serif text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif mt-3 mb-3">{s.title}</h2>
                <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal/50 mb-5">
                  {s.occasion}
                </p>
                <p className="text-charcoal/70 leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2 mb-8">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm">
                      <span className="size-1.5 rounded-full bg-gold" /> {h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/booking"
                    className="bg-charcoal text-cream px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-gold transition-colors"
                  >
                    Request This Setup
                  </Link>
                  <a
                    href={whatsappLink(
                      `Hello Wonder Atelier, I'd like to inquire about ${s.title}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-charcoal/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-charcoal hover:text-cream transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
