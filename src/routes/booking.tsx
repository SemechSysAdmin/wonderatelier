import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { whatsappLink } from "@/lib/site";
import { Upload } from "lucide-react";
import { Helmet } from "react-helmet-async";

export const Route = createFileRoute("/booking")({
  component: BookingPage,
});

const eventTypes = [
  "Wedding",
  "Birthday",
  "Proposal",
  "Baby Shower",
  "Bridal Shower",
  "Corporate Event",
  "Other",
];
const services = [
  "Floral Styling",
  "Balloon Decor",
  "Full Event Styling",
  "Backdrop / Flower Wall",
  "Table Styling",
  "Equipment Rentals",
];
const budgets = ["Under ₦500,000", "₦500k – ₦1.5M", "₦1.5M – ₦5M", "₦5M+", "Let's discuss"];

function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: eventTypes[0],
    date: "",
    venue: "",
    guests: "",
    services: [] as string[],
    rentals: "",
    budget: budgets[0],
    notes: "",
  });

  function toggleService(s: string) {
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = `Hello Wonder Atelier! New booking inquiry:\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nEvent: ${form.eventType}\nDate: ${form.date}\nVenue: ${form.venue}\nGuests: ${form.guests}\n\nServices: ${form.services.join(", ")}\nRentals: ${form.rentals}\nBudget: ${form.budget}\n\nNotes: ${form.notes}`;
    window.open(whatsappLink(message), "_blank");
  }

  return (
    <div>
      <Helmet>
        <title>Book Your Event Wonder Atelier · Abuja Event Decoration</title>
        <meta
          name="description"
          content="Reserve your date with Wonder Atelier. Tell us about your event and we'll craft a bespoke proposal."
        />
        <meta property="og:title" content="Book Your Event · Wonder Atelier" />
        <meta
          property="og:description"
          content="Let's create your dream event. Begin your booking inquiry."
        />
        <meta property="og:url" content="/booking" />
        <link rel="canonical" href="/booking" />
      </Helmet>
      <PageHeader
        kicker="Let's Begin"
        title="Let's Create Your Dream Event."
        subtitle="Share a few details and our team will reach out within 24 hours with a bespoke proposal."
      />

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <form
            onSubmit={onSubmit}
            className="space-y-10 bg-white p-8 md:p-12 border border-gold/20"
          >
            <Group title="01 · About You">
              <div className="grid md:grid-cols-2 gap-5">
                <Field
                  label="Full Name"
                  required
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                />
                <Field
                  label="Phone / WhatsApp"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <div className="md:col-span-2">
                  <Field
                    label="Email Address"
                    type="email"
                    required
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                </div>
              </div>
            </Group>

            <Group title="02 · Your Event">
              <div className="grid md:grid-cols-2 gap-5">
                <Select
                  label="Event Type"
                  value={form.eventType}
                  options={eventTypes}
                  onChange={(v) => setForm({ ...form, eventType: v })}
                />
                <Field
                  label="Event Date"
                  type="date"
                  value={form.date}
                  onChange={(v) => setForm({ ...form, date: v })}
                />
                <Field
                  label="Venue / Location"
                  value={form.venue}
                  onChange={(v) => setForm({ ...form, venue: v })}
                />
                <Field
                  label="Number of Guests"
                  type="number"
                  value={form.guests}
                  onChange={(v) => setForm({ ...form, guests: v })}
                />
              </div>
            </Group>

            <Group title="03 · Services Required">
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.22em] border transition-colors ${
                      form.services.includes(s)
                        ? "bg-charcoal text-cream border-charcoal"
                        : "border-charcoal/20 hover:border-gold hover:text-gold"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Group>

            <Group title="04 · Rental Items (optional)">
              <Field
                label="Items you'd like to rent"
                value={form.rentals}
                onChange={(v) => setForm({ ...form, rentals: v })}
                placeholder="e.g. Flower wall, 20 throne chairs, LED numbers"
              />
            </Group>

            <Group title="05 · Budget & Inspiration">
              <Select
                label="Budget Range"
                value={form.budget}
                options={budgets}
                onChange={(v) => setForm({ ...form, budget: v })}
              />
              <div className="mt-5">
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/50 font-semibold">
                    Tell us more
                  </span>
                  <textarea
                    rows={5}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Vision, colour palette, mood, references..."
                    className="mt-2 w-full bg-transparent border border-charcoal/15 p-4 focus:outline-none focus:border-gold transition-colors text-sm"
                  />
                </label>
              </div>
              <label className="mt-5 flex items-center gap-3 cursor-pointer text-sm text-charcoal/60 border border-dashed border-charcoal/25 px-5 py-4 hover:border-gold hover:text-gold transition-colors">
                <Upload className="size-4" />
                <span>Attach inspiration images (optional)</span>
                <input type="file" multiple className="hidden" />
              </label>
            </Group>

            <div className="pt-4 border-t border-gold/15 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <p className="text-xs text-charcoal/50">We respond within 24 hours, Mon–Sat.</p>
              <button
                type="submit"
                className="bg-gold text-cream px-10 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:brightness-110 transition w-full sm:w-auto"
              >
                Send Inquiry via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-2xl mb-5 pb-3 border-b border-gold/20">{title}</h2>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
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
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-transparent border-b border-charcoal/20 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
      />
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/50 font-semibold">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-transparent border-b border-charcoal/20 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
