import { motion } from 'framer-motion';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { fadeInUp } from '../animations/motion';

export function TransformationSection() {
  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3">
              04 — The Transformation Experience
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725] max-w-2xl">
              SEE THE DIFFERENCE A FRESH COAT CAN MAKE.
            </h2>
          </div>
          <p className="text-sm text-[#252725]/70 max-w-sm">
            Drag the divider across the frame to compare the original surface with the finished
            interior.
          </p>
        </div>

        <BeforeAfterSlider
          beforeImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85"
          afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
          beforeLabel="ORIGINAL"
          afterLabel="FINISHED"
          className="aspect-[16/10] sm:aspect-[16/9] max-h-[640px]"
        />
      </motion.div>
    </section>
  );
}
