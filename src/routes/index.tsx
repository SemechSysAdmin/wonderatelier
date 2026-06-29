import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Heart, Award, Quote, Star } from "lucide-react";
import { whatsappLink, SITE } from "@/lib/site";
import heroWedding from "@/assets/hero-wedding.jpg";
import balloonDetail from "@/assets/balloon-detail.jpg";
import serviceBalloons from "@/assets/service-balloons.jpg";
import serviceFloral from "@/assets/service-floral.jpg";
import serviceProposal from "@/assets/service-proposal.jpg";
import rentalChairs from "@/assets/rental-chairs.jpg";
import rentalFlowerwall from "@/assets/rental-flowerwall.jpg";
import rentalLed from "@/assets/rental-led.jpg";
import rentalChampagne from "@/assets/rental-champagne.jpg";
import galleryBirthday from "@/assets/gallery-birthday.jpg";
import galleryBridal from "@/assets/gallery-bridal.jpg";
import galleryCorporate from "@/assets/gallery-corporate.jpg";
import galleryCeremony from "@/assets/gallery-ceremony.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/")({
  component: Home,
});

const services = [
  {
    img: serviceBalloons,
    title: "Bespoke Balloon Decor",
    desc: "Sculptural organic installations that define the mood of your celebration.",
  },
  {
    img: serviceFloral,
    title: "Floral Installations",
    desc: "Seasonal blooms sourced globally, arranged into living masterpieces.",
  },
  {
    img: serviceProposal,
    title: "Event Concept & Styling",
    desc: "Full aesthetic direction — proposals, galas, and milestone moments.",
  },
];

const whyUs = [
  {
    icon: Sparkles,
    title: "Atelier-Crafted",
    desc: "Every installation is custom-designed in-house — never templated.",
  },
  {
    icon: Heart,
    title: "Detail Obsessed",
    desc: "From the petal to the place card, we honour every nuance of your day.",
  },
  {
    icon: Award,
    title: "Trusted by Abuja",
    desc: "Hundreds of celebrations styled for brides, families, and corporates.",
  },
];

const testimonials = [
  {
    quote:
      "Wonder Atelier transformed our wedding into a dream. Every guest gasped when they walked in.",
    name: "Adaeze & Tunde",
    event: "Wedding · Maitama",
  },
  {
    quote: "Their florals are unmatched in Abuja. Stress-free, elegant, and beyond beautiful.",
    name: "Hauwa O.",
    event: "40th Birthday",
  },
  {
    quote:
      "We rented their flower wall and throne chairs — premium quality, on time, flawless service.",
    name: "Lola Events",
    event: "Vendor Partner",
  },
];

function Home() {
  return (
    <div>
      <Helmet>
        <title>Wonder Atelier Luxury Event Decoration & Rentals in Abuja</title>
        <meta
          name="description"
          content="Transforming celebrations into unforgettable experiences. Bespoke floral styling, balloon decor, weddings, and premium rentals in Abuja."
        />
        <meta property="og:title" content="Wonder Atelier Luxury Event Decoration in Abuja" />
        <meta
          property="og:description"
          content="Bespoke floral styling, balloon decor, weddings, and premium event rentals in Abuja."
        />
        <meta property="og:url" content="/" />
        <link rel="canonical" href="/" />
      </Helmet>
      {/* Promo banner */}
      <div className="bg-charcoal text-cream py-2.5 px-6 text-center text-[11px] uppercase tracking-[0.25em]">
        <span className="text-gold">●</span> Now booking 2026 weddings · Limited dates ·{" "}
        <Link to="/booking" className="underline underline-offset-4 hover:text-gold">
          Reserve yours
        </Link>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-12 gap-8 items-center min-h-[88vh] py-16">
          <div className="col-span-12 lg:col-span-5 z-10 animate-reveal">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-5 block">
              Luxury Event Curation · Abuja
            </span>
            <h1 className="text-4xl md:text-6xl font-serif leading-[1.02] mb-7 text-balance">
              Transforming <span className="italic font-medium">Celebrations</span> Into
              Unforgettable Experiences
            </h1>
            <p className="text-lg text-charcoal/65 mb-9 max-w-md leading-relaxed text-pretty">
              Luxury floral styling, balloon decor, and premium event rentals designed to make every
              celebration extraordinary.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="bg-gold text-cream px-7 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:brightness-110 transition inline-flex items-center gap-2"
              >
                Book Your Event <ArrowRight className="size-3.5" />
              </Link>
              <Link
                to="/gallery"
                className="border border-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-charcoal hover:text-cream transition"
              >
                View Gallery
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-6 text-xs text-charcoal/50">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </div>
              <span>500+ celebrations styled across Abuja</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 relative animate-fade">
            <div className="relative w-full aspect-4/5 lg:aspect-5/4">
              <img
                src={heroWedding}
                alt="Luxury outdoor wedding reception with cascading floral installation by Wonder Atelier"
                width={1600}
                height={1100}
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-8 -left-8 hidden lg:block w-56 aspect-square border-10 border-cream overflow-hidden shadow-2xl">
                <img
                  src={balloonDetail}
                  alt="Blush and gold balloon arch detail"
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -top-6 -right-6 hidden lg:flex flex-col bg-cream px-6 py-5 shadow-xl border-l-2 border-gold">
                <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal/50">
                  Est.
                </span>
                <span className="text-3xl font-serif">2023</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
            <div>
              <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
                Our Expertise
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-balance">
                From intimate proposals <br className="hidden md:block" /> to grand celebrations.
              </h2>
            </div>
            <Link
              to="/services"
              className="text-gold border-b border-gold pb-1 text-[12px] uppercase tracking-[0.22em] font-medium hover:tracking-[0.28em] transition-all"
            >
              Browse All Services
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((s) => (
              <Link key={s.title} to="/services" className="group cursor-pointer">
                <div className="overflow-hidden mb-6 aspect-3/4">
                  <img
                    src={s.img}
                    alt={s.title}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-gold transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-charcoal/55 leading-relaxed">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 bg-blush/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
              Why Wonder Atelier
            </span>
            <h2 className="text-4xl md:text-5xl font-serif italic">Beauty in every detail.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {whyUs.map((w) => (
              <div key={w.title} className="text-center">
                <div className="size-14 mx-auto mb-6 grid place-items-center border border-gold/40 rounded-full">
                  <w.icon className="size-5 text-gold" />
                </div>
                <h3 className="text-xl font-serif mb-3">{w.title}</h3>
                <p className="text-sm text-charcoal/60 leading-relaxed max-w-xs mx-auto">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex justify-between items-end mb-12 flex-wrap gap-4">
            <div>
              <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
                Transformations
              </span>
              <h2 className="text-4xl md:text-5xl font-serif">A glimpse of our world.</h2>
            </div>
            <Link
              to="/gallery"
              className="text-[12px] uppercase tracking-[0.22em] border-b border-charcoal pb-1 hover:text-gold hover:border-gold"
            >
              View Full Gallery
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[galleryCeremony, galleryBirthday, galleryBridal, galleryCorporate].map((g, i) => (
              <div
                key={i}
                className={`overflow-hidden ${i % 2 === 0 ? "aspect-3/4" : "aspect-3/4 mt-0 md:mt-12"} group`}
              >
                <img
                  src={g}
                  alt="Wonder Atelier event styling"
                  width={900}
                  height={1100}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RENTAL PREVIEW */}
      <section className="py-24 lg:py-32 bg-charcoal text-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-4">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-4 block">
              For Planners & Vendors
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              The Rental <br />
              <span className="italic text-gold">Collection</span>
            </h2>
            <p className="text-cream/65 mb-8 leading-relaxed max-w-sm">
              Access Abuja&apos;s most exclusive inventory of throne chairs, flower walls, LED
              letters, and premium backdrops.
            </p>
            <ul className="space-y-3 mb-10 text-sm">
              {[
                "Throne chairs & premium seating",
                "Champagne walls & dessert stands",
                "LED numbers & letters",
                "Flower walls & sculptural backdrops",
              ].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-gold" />
                  {x}
                </li>
              ))}
            </ul>
            <Link
              to="/rentals"
              className="inline-block bg-cream text-charcoal px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-bold hover:bg-gold hover:text-cream transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-3 md:gap-4">
            {[
              { img: rentalChairs, label: "Throne Chairs" },
              { img: rentalFlowerwall, label: "Flower Walls" },
              { img: rentalLed, label: "LED Numbers" },
              { img: rentalChampagne, label: "Champagne Walls" },
            ].map((r) => (
              <div key={r.label} className="relative aspect-4/3 overflow-hidden group">
                <img
                  src={r.img}
                  alt={r.label}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-linear-to-t from-charcoal/80 to-transparent">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-cream">
                    {r.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
              Kind Words
            </span>
            <h2 className="text-4xl md:text-5xl font-serif italic">Loved by our clients.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-white p-8 border border-gold/20 relative">
                <Quote className="size-7 text-gold mb-5" />
                <blockquote className="font-serif text-lg italic leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="border-t border-gold/15 pt-4">
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-charcoal/50 mt-1">
                    {t.event}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM CTA */}
      <section className="py-24 bg-blush/40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
            Follow the atelier
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-4 italic">@wonder.atelier</h2>
          <p className="text-charcoal/60 mb-8">
            Daily inspiration from our latest setups, behind the scenes, and styling moments.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-charcoal text-cream px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-gold transition-colors"
          >
            View on Instagram
          </a>
        </div>
        <div className="mt-12 grid grid-cols-3 md:grid-cols-6 gap-2 max-w-6xl mx-auto px-2">
          {[
            galleryBirthday,
            galleryBridal,
            galleryCorporate,
            galleryCeremony,
            serviceFloral,
            serviceProposal,
          ].map((g, i) => (
            <div key={i} className="aspect-square overflow-hidden">
              <img
                src={g}
                alt=""
                width={400}
                height={400}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif italic mb-6">
            Ready to plan your moment?
          </h2>
          <p className="text-charcoal/60 mb-8">
            Chat with our team via WhatsApp for a fast, friendly consultation.
          </p>
          <a
            href={whatsappLink("Hello Wonder Atelier! I'd like to plan an event with you.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp text-white px-8 py-4 rounded-full text-sm font-semibold hover:brightness-110 transition"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
