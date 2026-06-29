import { whatsappLink } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wonder Atelier on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-whatsapp text-white pl-4 pr-5 py-3 rounded-full shadow-2xl hover:scale-105 transition-transform"
    >
      <MessageCircle className="size-5" />
      <span className="text-sm font-medium tracking-wide hidden sm:inline">Chat with us</span>
    </a>
  );
}
