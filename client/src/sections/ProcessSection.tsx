import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { fadeInUp } from '../animations/motion';

const STEPS = [
  {
    number: '01',
    title: 'CONSULTATION',
    description: "Understand the client's space, requirements and expectations.",
  },
  {
    number: '02',
    title: 'SITE INSPECTION',
    description: 'Review the surface condition and project requirements.',
  },
  {
    number: '03',
    title: 'PREPARATION',
    description: 'Prepare surfaces, protect furniture and ensure appropriate groundwork.',
  },
  {
    number: '04',
    title: 'PAINTING',
    description: 'Execute the work with consistent application and attention to detail.',
  },
  {
    number: '05',
    title: 'FINAL INSPECTION',
    description: 'Review the finishing quality and complete the handover.',
  },
];

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15">
      <div className="mb-14">
        <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3">
          05 — Our Process
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725]">
          DISCIPLINED EXECUTION
        </h2>
      </div>

      <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-10">
        {/* Background track */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#252725]/12"
        />
        {/* Scroll-animated progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, originY: 0 }}
          className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#A65F40]"
        />

        {STEPS.map((step) => (
          <motion.div
            key={step.number}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline pb-8 border-b border-[#252725]/10 last:border-b-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[27px] sm:-left-[37px] top-1.5 w-3 h-3 rounded-full bg-[#F1EBDD] border-2 border-[#A65F40]"
            />
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#A65F40]">
                {step.number}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl uppercase text-[#252725]">
                {step.title}
              </h3>
            </div>
            <p className="md:col-span-8 text-base text-[#252725]/80 leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
