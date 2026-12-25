import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../animations/motion';

const STRENGTHS = [
  {
    title: 'Skilled workmanship',
    detail: 'Experienced applicators trained in clean cut-lines, even rolling, and texture control.',
  },
  {
    title: 'Detailed surface preparation',
    detail: 'Putty skimming, crack filling, sanding, and priming before a single topcoat is opened.',
  },
  {
    title: 'Quality paint materials',
    detail: 'Low-VOC interior emulsions and weather-shield exterior coatings from trusted manufacturers.',
  },
  {
    title: 'Professional execution',
    detail: 'Furniture masking, floor protection, and daily site tidiness from start to handover.',
  },
  {
    title: 'Residential and commercial experience',
    detail: 'Tailored workflows for occupied homes, villas, retail spaces, and corporate offices.',
  },
  {
    title: 'Customer-focused communication',
    detail: 'Clear scope breakdowns, transparent scheduling, and responsive WhatsApp & email updates.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="mb-14">
          <motion.span
            variants={fadeInUp}
            className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3"
          >
            06 — Why Choose Us
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725]"
          >
            BUILT ON TRUST &amp; FINISH
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {STRENGTHS.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="border-t border-[#252725]/20 pt-5 space-y-2.5"
            >
              <span className="text-xs font-semibold tracking-[0.18em] text-[#A65F40]">
                0{idx + 1}
              </span>
              <h3 className="font-display font-bold text-xl text-[#252725]">{item.title}</h3>
              <p className="text-sm text-[#252725]/75 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
