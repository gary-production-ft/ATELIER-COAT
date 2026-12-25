import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../config/business';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const current = TESTIMONIALS[index];

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3">
            07 — Client Perspectives
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725]">
            WORDS FROM CLIENTS
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={prev}
            className="w-11 h-11 rounded-sm border border-[#252725]/20 flex items-center justify-center hover:bg-[#252725] hover:text-[#F1EBDD] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className="w-11 h-11 rounded-sm border border-[#252725]/20 flex items-center justify-center hover:bg-[#252725] hover:text-[#F1EBDD] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-[#FFFFFF]/70 border border-[#252725]/12 rounded-sm p-8 sm:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="space-y-6 max-w-3xl"
          >
            <Quote className="w-8 h-8 text-[#A65F40]/60" />
            <p className="font-display text-xl sm:text-3xl leading-snug text-[#252725]">
              &ldquo;{current.quote}&rdquo;
            </p>
            <div className="pt-4 border-t border-[#252725]/10 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-[#252725]">{current.author}</p>
                <p className="text-xs text-[#252725]/60 uppercase tracking-[0.14em] mt-0.5">
                  {current.projectType}
                </p>
              </div>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#A65F40]">
                0{index + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
