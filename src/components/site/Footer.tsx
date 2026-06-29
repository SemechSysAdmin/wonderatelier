// import { Link } from "@tanstack/react-router";
// import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
// import { SITE, whatsappLink } from "@/lib/site";
// import logo from "@/assets/logo.jpeg";

// export function Footer() {
//   return (
//     <footer className="bg-cream border-t border-gold/20 pt-24 pb-10">
//       <div className="max-w-7xl mx-auto px-6 lg:px-10">
//         <div className="text-center max-w-2xl mx-auto mb-20">
//           <span className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold">
//             Let&apos;s Begin
//           </span>
//           <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-5 italic">
//             Let&apos;s Create Your Dream Event
//           </h2>
//           <p className="text-charcoal/60 mb-8">
//             From the first idea to the final petal — our atelier is ready to bring your celebration
//             to life.
//           </p>
//           <div className="flex flex-wrap gap-4 justify-center">
//             <Link
//               to="/booking"
//               className="bg-charcoal text-cream px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-gold transition-colors"
//             >
//               Book a Consultation
//             </Link>
//             <a
//               href={whatsappLink()}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="border border-charcoal/80 px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-charcoal hover:text-cream transition-colors"
//             >
//               Chat on WhatsApp
//             </a>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-gold/15 pt-14 text-sm">
//           <div className="md:col-span-2">
//             <div className="flex items-center gap-3 mb-4">
//               <img
//                 src={logo}
//                 alt="Wonder Atelier"
//                 className="h-14 w-14 rounded-full object-cover ring-1 ring-gold/40"
//               />
//               <div className="text-2xl font-serif font-bold">
//                 WONDER <span className="italic font-light text-gold">ATELIER</span>
//               </div>
//             </div>
//             <p className="text-charcoal/60 max-w-sm leading-relaxed">
//               Abuja&apos;s premier destination for luxury floral installations, balloon artistry,
//               and bespoke event rentals.
//             </p>
//           </div>
//           <div>
//             <h4 className="font-semibold uppercase tracking-[0.22em] text-[10px] mb-5">Studio</h4>
//             <ul className="space-y-3 text-charcoal/70">
//               <li className="flex items-start gap-2">
//                 <MapPin className="size-3.5 mt-1 text-gold" /> {SITE.location}
//               </li>
//               <li className="flex items-center gap-2">
//                 <Phone className="size-3.5 text-gold" /> {SITE.phoneIntl}
//               </li>
//               <li className="flex items-center gap-2">
//                 <Mail className="size-3.5 text-gold" /> {SITE.email}
//               </li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="font-semibold uppercase tracking-[0.22em] text-[10px] mb-5">Follow</h4>
//             <div className="flex gap-4 mb-6">
//               <a
//                 href={SITE.instagram}
//                 aria-label="Instagram"
//                 className="size-9 grid place-items-center border border-charcoal/15 hover:bg-gold hover:text-cream hover:border-gold transition-colors"
//               >
//                 <Instagram className="size-4" />
//               </a>
//               <a
//                 href={SITE.facebook}
//                 aria-label="Facebook"
//                 className="size-9 grid place-items-center border border-charcoal/15 hover:bg-gold hover:text-cream hover:border-gold transition-colors"
//               >
//                 <Facebook className="size-4" />
//               </a>
//             </div>
//             <h4 className="font-semibold uppercase tracking-[0.22em] text-[10px] mb-3">Hours</h4>
//             <p className="text-charcoal/70 text-xs leading-relaxed">
//               Mon – Sat · 9am – 7pm
//               <br />
//               Sunday · By appointment
//             </p>
//           </div>
//         </div>

//         <div className="mt-16 pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/40">
//           <p>&copy; {new Date().getFullYear()} Wonder Atelier. All rights reserved.</p>
//           <p>Crafted with care · Abuja, Nigeria</p>
//         </div>
//       </div>
//     </footer>
//   );
// }

import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";

import { SITE, whatsappLink } from "@/lib/site";
import logo from "@/assets/logo.jpeg";

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream border-t border-gold/20 pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* CTA */}
        <section className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-gold uppercase tracking-[0.3em] text-[11px] font-semibold">
            Let's Begin
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-5 italic">
            Let's Create Your Dream Event
          </h2>
          <p className="text-charcoal/60 mb-8">
            From the first idea to the final petal — our atelier is ready to bring your celebration
            to life.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/booking"
              className="bg-charcoal text-cream px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-gold transition-colors"
            >
              Book a Consultation
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-charcoal/80 px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-charcoal hover:text-cream transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-gold/15 pt-14 text-sm">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Wonder Atelier"
                loading="lazy"
                decoding="async"
                className="h-14 w-14 rounded-full object-cover ring-1 ring-gold/40"
              />
              <div className="text-2xl font-serif font-bold">
                WONDER <span className="italic font-light text-gold">ATELIER</span>
              </div>
            </div>
            <p className="text-charcoal/60 max-w-sm leading-relaxed">
              Abuja's premier destination for luxury floral installations, balloon artistry, and
              bespoke event rentals.
            </p>
          </div>

          {/* Studio */}
          <div>
            <h3 className="font-semibold uppercase tracking-[0.22em] text-[10px] mb-5">Studio</h3>
            <address className="not-italic space-y-3 text-charcoal/70">
              <p className="flex items-start gap-2">
                <MapPin className="size-3.5 mt-1 text-gold shrink-0" aria-hidden="true" />
                <span>{SITE.location}</span>
              </p>
              <p>
                <a
                  href={`tel:${SITE.phoneIntl}`}
                  className="flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Phone className="size-3.5 text-gold shrink-0" aria-hidden="true" />
                  <span>{SITE.phoneIntl}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <Mail className="size-3.5 text-gold shrink-0" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </p>
            </address>
          </div>

          {/* Follow + Hours */}
          <div>
            <h3 className="font-semibold uppercase tracking-[0.22em] text-[10px] mb-5">Follow</h3>
            <div className="flex gap-4 mb-6">
              <a
                href={SITE.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="size-11 md:size-9 grid place-items-center border border-charcoal/15 hover:bg-gold hover:text-cream hover:border-gold transition-colors"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={SITE.facebook}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="size-11 md:size-9 grid place-items-center border border-charcoal/15 hover:bg-gold hover:text-cream hover:border-gold transition-colors"
              >
                <FacebookIcon className="size-4" />
              </a>
            </div>
            <h3 className="font-semibold uppercase tracking-[0.22em] text-[10px] mb-3">Hours</h3>
            <p className="text-charcoal/70 text-xs leading-relaxed">
              Mon – Sat · 9am – 7pm
              <br />
              Sunday · By appointment
            </p>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-16 pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-charcoal/40">
          <p>&copy; {CURRENT_YEAR} Wonder Atelier. All rights reserved.</p>
          <p>Crafted with care · Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
