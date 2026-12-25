import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'services', 'projects', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F1EBDD]/90 backdrop-blur-md border-b border-[#252725]/10 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-display font-bold text-lg sm:text-xl tracking-[0.14em] uppercase text-[#252725] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A65F40]"
          >
            {BUSINESS_CONFIG.name}
          </a>

          {/* Desktop Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative text-xs font-semibold tracking-[0.18em] uppercase transition-colors py-1 ${
                    isActive ? 'text-[#A65F40]' : 'text-[#252725]/80 hover:text-[#252725]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#A65F40]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#quote');
              }}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#252725] text-[#F1EBDD] text-xs font-semibold tracking-[0.15em] uppercase rounded-sm hover:bg-[#A65F40] transition-colors min-h-[44px]"
            >
              GET A FREE QUOTE
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#252725]/20 text-[#252725] hover:bg-[#252725]/5"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Custom Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 bg-[#252725] text-[#F1EBDD] flex flex-col justify-between px-6 pt-24 pb-10 md:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-display text-3xl font-bold tracking-tight flex items-baseline gap-4 hover:text-[#A65F40] transition-colors"
                >
                  <span className="text-xs font-sans tracking-[0.2em] text-[#A8AA87]">
                    0{idx + 1}
                  </span>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#F1EBDD]/15 pt-6">
              <a
                href="#quote"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#quote');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#A65F40] text-[#FFFFFF] text-xs font-semibold tracking-[0.18em] uppercase rounded-sm"
              >
                GET A FREE QUOTE
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="text-xs text-[#F1EBDD]/60 tracking-wide">
                {BUSINESS_CONFIG.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
