export const SITE = {
  name: "Wonder Atelier",
  tagline: "Luxury Floral, Balloon & Event Decor — Abuja",
  phone: "08162122331",
  phoneIntl: "+234 816 212 2331",
  whatsappNumber: "2348162122331",
  location: "10, Kabusa Garden Estate, Abuja, Nigeria",
  email: "hello@wonderatelier.ng",
  instagram: "https://instagram.com/",
  pinterest: "https://pinterest.com/",
  facebook: "https://facebook.com/",
} as const;

export function whatsappLink(
  message = "Hello Wonder Atelier, I'd love to inquire about your services.",
) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
