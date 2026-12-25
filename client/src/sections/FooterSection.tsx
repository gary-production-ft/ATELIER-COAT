import { ArrowUpRight, ExternalLink, Mail, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';

export function FooterSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#252725] text-[#F1EBDD] pt-24 pb-10 px-5 sm:px-8 border-t border-[#252725]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Closing Editorial CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[#F1EBDD]/15 pb-16">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A8AA87]">
              09 — Let&apos;s Begin
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl leading-[0.98] tracking-[-0.02em] uppercase">
              READY FOR A FRESH
              <span className="block text-[#A65F40]">PERSPECTIVE?</span>
            </h2>
            <p className="text-base sm:text-lg text-[#F1EBDD]/75 max-w-xl">
              Tell us about your space. Let&apos;s make it look exceptional.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
            <button
              type="button"
              onClick={() => scrollTo('quote')}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#A65F40] text-[#FFFFFF] text-xs font-semibold tracking-[0.18em] uppercase rounded-sm hover:bg-[#8C4D32] transition-colors min-h-[48px] cursor-pointer"
            >
              REQUEST A QUOTE
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#F1EBDD]/25 text-[#F1EBDD] text-xs font-semibold tracking-[0.18em] uppercase rounded-sm hover:border-[#A8AA87] hover:text-[#A8AA87] transition-colors min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              WHATSAPP
            </a>
          </div>
        </div>

        {/* Contact Details & Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A8AA87]">
              Direct Contact
            </h3>
            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="flex items-center gap-2.5 text-[#F1EBDD]/85 hover:text-[#A65F40] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#A65F40]" />
              {BUSINESS_CONFIG.phoneDisplay}
            </a>
            <a
              href={`mailto:${BUSINESS_CONFIG.email}`}
              className="flex items-center gap-2.5 text-[#F1EBDD]/85 hover:text-[#A65F40] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#A65F40]" />
              {BUSINESS_CONFIG.email}
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A8AA87]">
              Studio &amp; Hours
            </h3>
            <p className="flex items-start gap-2.5 text-[#F1EBDD]/85">
              <MapPin className="w-4 h-4 text-[#A65F40] shrink-0 mt-0.5" />
              <span>{BUSINESS_CONFIG.location}</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#F1EBDD]/85">
              <Clock className="w-4 h-4 text-[#A65F40] shrink-0" />
              <span>{BUSINESS_CONFIG.hours}</span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A8AA87]">
              Navigation
            </h3>
            <ul className="space-y-2">
              {['home', 'services', 'projects', 'about', 'quote'].map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(id)}
                    className="uppercase text-xs tracking-[0.16em] text-[#F1EBDD]/75 hover:text-[#A65F40] transition-colors cursor-pointer"
                  >
                    {id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A8AA87]">
              Follow
            </h3>
            <a
              href={BUSINESS_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-[#F1EBDD]/85 hover:text-[#A65F40] transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-[#A65F40]" />
              Instagram
            </a>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="pt-8 border-t border-[#F1EBDD]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display font-bold text-3xl sm:text-5xl tracking-[0.12em] uppercase text-[#F1EBDD]/90">
            {BUSINESS_CONFIG.name}
          </span>
          <span className="text-xs text-[#F1EBDD]/50">
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
