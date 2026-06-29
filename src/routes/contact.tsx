import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { SITE, whatsappLink } from "@/lib/site";
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, MessageCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = `Hello Wonder Atelier!\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`;
    window.open(whatsappLink(msg), "_blank");
  }

  return (
    <div>
      <Helmet>
        <title>Contact Wonder Atelier · Luxury Event Design in Abuja</title>
        <meta
          name="description"
          content="Get in touch with Wonder Atelier. WhatsApp, phone, email, and studio location in Abuja."
        />
        <meta property="og:title" content="Contact Wonder Atelier" />
        <meta
          property="og:description"
          content="We'd love to hear about your event. Reach us by WhatsApp, phone or email."
        />
        <meta property="og:url" content="/contact" />
        <link rel="canonical" href="/contact" />
      </Helmet>
      <PageHeader
        kicker="Get In Touch"
        title="We'd love to hear from you."
        subtitle="Whether it's an inquiry, collaboration, or trade rental — we reply within 24 hours."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Info */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h2 className="font-serif text-3xl mb-6">The Studio</h2>
              <ul className="space-y-5 text-charcoal/75">
                <li className="flex gap-4">
                  <MapPin className="size-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">Visit</div>
                    <div className="text-sm">{SITE.location}</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="size-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">Call</div>
                    <a
                      href={`tel:${SITE.phoneIntl.replace(/\s/g, "")}`}
                      className="text-sm hover:text-gold"
                    >
                      {SITE.phoneIntl}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="size-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">Email</div>
                    <a href={`mailto:${SITE.email}`} className="text-sm hover:text-gold">
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="size-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">Studio Hours</div>
                    <div className="text-sm">
                      Mon – Sat · 9am – 7pm
                      <br />
                      Sunday · By appointment
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-whatsapp text-white px-6 py-4 rounded-full font-semibold hover:brightness-110 transition"
            >
              <MessageCircle className="size-5" /> Chat on WhatsApp
            </a>

            <div>
              <h3 className="text-[10px] uppercase tracking-[0.25em] text-charcoal/50 mb-4">
                Follow
              </h3>
              <div className="flex gap-3">
                <a
                  href={SITE.instagram}
                  aria-label="Instagram"
                  className="size-11 grid place-items-center border border-charcoal/20 hover:bg-gold hover:text-cream hover:border-gold transition-colors"
                >
                  <Instagram className="size-4" />
                </a>
                <a
                  href={SITE.facebook}
                  aria-label="Facebook"
                  className="size-11 grid place-items-center border border-charcoal/20 hover:bg-gold hover:text-cream hover:border-gold transition-colors"
                >
                  <Facebook className="size-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="bg-white p-8 md:p-10 border border-gold/20 space-y-5"
            >
              <h2 className="font-serif text-3xl mb-2">Send a message</h2>
              <p className="text-sm text-charcoal/55 mb-4">
                Quick inquiry form — your message will continue on WhatsApp.
              </p>
              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  label="Your Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <div className="md:col-span-2">
                  <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                </div>
              </div>
              <label className="block">
                <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/50 font-semibold">
                  Message
                </span>
                <textarea
                  rows={6}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full bg-transparent border border-charcoal/15 p-4 focus:outline-none focus:border-gold transition-colors text-sm"
                />
              </label>
              <button className="bg-charcoal text-cream px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-gold transition w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="aspect-16/7 w-full overflow-hidden border border-gold/20">
            <iframe
              title="Wonder Atelier Studio Location"
              src="https://www.google.com/maps?q=Maitama%20Abuja%20Nigeria&output=embed"
              className="w-full h-full grayscale-20"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/50 font-semibold">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-transparent border-b border-charcoal/20 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
      />
    </label>
  );
}
