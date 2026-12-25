import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, paintReveal } from '../animations/motion';

const PILLARS = [
  'Professional preparation',
  'Consistent finishing quality',
  'Attention to detail',
  'Reliable execution',
  'Respect for customer property',
  'Residential and commercial expertise',
];

export function BrandIntroSection() {
  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        <div className="lg:col-span-7 space-y-8">
          <motion.span
            variants={fadeInUp}
            className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40]"
          >
            01 — Studio Philosophy
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-3xl sm:text-5xl leading-[1.05] tracking-[-0.02em] uppercase text-[#252725]"
          >
            MORE THAN JUST PAINT.
            <span className="block text-[#252725]/70 mt-2">
              IT&apos;S THE FEELING OF A FINISHED SPACE.
            </span>
          </motion.h2>

          <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar}
                className="flex items-start gap-3 py-3 border-b border-[#252725]/12"
              >
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#A65F40] mt-0.5">
                  0{idx + 1}
                </span>
                <span className="text-sm sm:text-base font-medium text-[#252725]">{pillar}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <motion.div
            variants={paintReveal}
            className="aspect-[3/4] overflow-hidden rounded-sm border border-[#252725]/10 mt-8"
          >
            <img
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80"
              alt="Careful wall preparation and primer rolling"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            variants={paintReveal}
            className="aspect-[3/4] overflow-hidden rounded-sm border border-[#252725]/10"
          >
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80"
              alt="Finished architectural room with warm textured walls"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
