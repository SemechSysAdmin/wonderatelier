import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import heroWedding from "@/assets/hero-wedding.jpg";
import serviceFloral from "@/assets/service-floral.jpg";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const values = [
  {
    num: "01",
    title: "Craftsmanship",
    desc: "Every installation is handcrafted in-house with obsessive care.",
  },
  { num: "02", title: "Elegance", desc: "Restraint, balance, and softness over noise — always." },
  {
    num: "03",
    title: "Service",
    desc: "Stress-free, seamless coordination from concept to clean-up.",
  },
  {
    num: "04",
    title: "Creativity",
    desc: "No two events look alike. Yours will feel entirely yours.",
  },
];

function AboutPage() {
  return (
    <div>
      <Helmet>
        <title>About Wonder Atelier · Luxury Event Design in Abuja</title>
        <meta
          name="description"
          content="Our story, philosophy, and devotion to crafting extraordinary celebrations across Abuja and beyond."
        />
        <meta property="og:title" content="About Wonder Atelier" />
        <meta
          property="og:description"
          content="The atelier behind Abuja's most beautiful celebrations."
        />
        <meta property="og:url" content="/about" />
        <link rel="canonical" href="/about" />
      </Helmet>
      <PageHeader
        kicker="Our Story"
        title="Designing celebrations worth remembering."
        subtitle="Wonder Atelier was born from a love of beauty, ritual, and the quiet magic of a room transformed by flowers and light."
      />

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-6">
            <img
              src={heroWedding}
              alt="A signature Wonder Atelier reception setup"
              width={1600}
              height={1100}
              loading="lazy"
              className="w-full aspect-4/5 object-cover"
            />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-4 block">
              Founded in Abuja, 2019
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-balance">
              A passion for the art of celebration.
            </h2>
            <div className="space-y-5 text-charcoal/70 leading-relaxed">
              <p>
                What began as a small floral studio in Maitama has grown into Abuja&apos;s
                most-loved luxury event design atelier. We exist to make the most important days of
                your life feel cinematic, intentional, and entirely you.
              </p>
              <p>
                Our team blends classical floral training with a modern editorial sensibility —
                sourcing rare blooms, fabricating bespoke installations, and curating an inventory
                of premium rentals that the city&apos;s top planners trust.
              </p>
              <p className="font-serif italic text-charcoal text-xl">
                &ldquo;We don&apos;t decorate rooms — we compose experiences.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blush/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-3 block">
              Our Philosophy
            </span>
            <h2 className="text-4xl md:text-5xl font-serif">
              Four values guide every event we touch.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.num} className="border-t border-gold pt-6">
                <div className="text-gold font-serif text-2xl mb-4">{v.num}</div>
                <h3 className="text-xl font-serif mb-3">{v.title}</h3>
                <p className="text-sm text-charcoal/65 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-12 gap-12 items-center">
          <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
            <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold mb-4 block">
              The Atelier Process
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">How we work with you.</h2>
            <ol className="space-y-6">
              {[
                ["Consultation", "We listen — to your vision, your venue, your story."],
                ["Mood & Design", "A bespoke concept board, palette, and detailed proposal."],
                ["Sourcing & Build", "Flowers flown in, props prepared, installations fabricated."],
                ["Setup & Magic", "On the day, our team transforms your space — flawlessly."],
              ].map(([title, desc], i) => (
                <li key={title} className="flex gap-5">
                  <div className="text-gold font-serif text-3xl shrink-0 w-10">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-xl font-serif mb-1">{title}</h3>
                    <p className="text-sm text-charcoal/60">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-6 order-1 lg:order-2">
            <img
              src={serviceFloral}
              alt="Hand-crafted floral arrangement"
              width={800}
              height={1000}
              loading="lazy"
              className="w-full aspect-4/5 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-charcoal text-cream text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif italic mb-6">
            Let&apos;s create something beautiful.
          </h2>
          <p className="text-cream/70 mb-8">
            Whether it&apos;s an intimate proposal or a 500-guest gala, we&apos;d love to hear from
            you.
          </p>
          <Link
            to="/booking"
            className="inline-block bg-gold text-cream px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:brightness-110 transition"
          >
            Begin Your Inquiry
          </Link>
        </div>
      </section>
    </div>
  );
}
