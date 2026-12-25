import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

interface FloatingWhatsAppProps {
  selectedService?: string;
}

export function FloatingWhatsApp({ selectedService }: FloatingWhatsAppProps) {
  const message = selectedService
    ? `Hello, I am interested in your ${selectedService.toLowerCase()} services. I would like to discuss a quotation for my property.`
    : 'Hello, I am interested in your residential or commercial painting services. I would like to discuss a quotation for my property.';

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 bg-[#252725] text-[#F1EBDD] hover:bg-[#A65F40] px-4 py-3 rounded-full shadow-lg border border-[#F1EBDD]/15 transition-all duration-300 min-h-[48px]"
    >
      <MessageCircle className="w-5 h-5 text-[#A8AA87] group-hover:text-white transition-colors" />
      <span className="text-xs font-semibold tracking-[0.14em] uppercase hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
