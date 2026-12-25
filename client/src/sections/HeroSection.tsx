import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { BUSINESS_CONFIG } from '../config/business';
import { EASE_EDITORIAL } from '../animations/motion';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col justify-between overflow-hidden"
    >
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252725]/15 pb-5">
        <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#252725]/75">
          <span>Residential</span>
          <span className="text-[#A65F40]">•</span>
          <span>Commercial</span>
          <span className="text-[#A65F40]">•</span>
          <span>Interior &amp; Exterior</span>
        </div>

        {/* Floating Availability Indicator */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF]/80 border border-[#252725]/10 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#252725]">
          <span className="w-2 h-2 rounded-full bg-[#A8AA87] animate-pulse" />
          {BUSINESS_CONFIG.availabilityText}
        </div>
      </div>

      {/* Main Editorial Headline + Asymmetrical Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end my-10 sm:my-14">
        <motion.div style={{ y: textY }} className="lg:col-span-7 space-y-7">
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            className="font-display font-bold text-[clamp(2.6rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.03em] text-[#252725] uppercase"
          >
            WE TRANSFORM SPACES.
            <span className="block text-[#A65F40] mt-2">ONE WALL AT A TIME.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_EDITORIAL }}
            className="text-base sm:text-lg text-[#252725]/80 max-w-xl leading-relaxed"
          >
            Professional residential and commercial painting, delivered with precision, care and
            attention to every detail.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#252725] text-[#F1EBDD] text-xs font-semibold tracking-[0.18em] uppercase rounded-sm hover:bg-[#A65F40] transition-colors min-h-[48px] cursor-pointer"
            >
              EXPLORE OUR WORK
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('quote')}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-transparent border border-[#252725]/30 text-[#252725] text-xs font-semibold tracking-[0.18em] uppercase rounded-sm hover:border-[#A65F40] hover:text-[#A65F40] transition-colors min-h-[48px] cursor-pointer"
            >
              REQUEST A QUOTE
            </button>
          </motion.div>
        </motion.div>

        {/* Hero Visual with Paint-Stroke Clip Reveal */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.5 }}
            animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.1, ease: EASE_EDITORIAL }}
            className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden rounded-sm border border-[#252725]/15 bg-[#E5DEC9]"
          >
            <motion.img
              style={{ y: imageY }}
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt="Professionally painted luxury warm ivory living room interior"
              className="w-full h-[112%] -mt-[6%] object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#252725]/85 backdrop-blur-sm text-[#F1EBDD] px-4 py-3 rounded-sm flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                Surface Craftsmanship
              </span>
              <span className="text-[11px] text-[#A8AA87] tracking-wide">
                {BUSINESS_CONFIG.serviceAreas}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll-to-Explore */}
      <div className="flex items-center justify-between border-t border-[#252725]/15 pt-5">
        <span className="text-xs tracking-[0.16em] uppercase text-[#252725]/60">
          Location: {BUSINESS_CONFIG.location}
        </span>

        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#252725]/80 hover:text-[#A65F40] transition-colors cursor-pointer"
        >
          Scroll to explore
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
