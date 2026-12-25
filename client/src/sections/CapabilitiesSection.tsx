import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../config/business';
import { fadeInUp, staggerContainer } from '../animations/motion';

interface CapabilitiesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function CapabilitiesSection({ onEnquireService }: CapabilitiesSectionProps) {
  return (
    <section
      id="services"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <motion.span
              variants={fadeInUp}
              className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3"
            >
              02 — Our Capabilities
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725]"
            >
              CRAFTED FOR EVERY SURFACE
            </motion.h2>
          </div>
          <motion.p variants={fadeInUp} className="text-sm sm:text-base text-[#252725]/75 max-w-md">
            Every project begins with thorough surface assessment and ends with a clean,
            architectural-grade finish.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service: ServiceItem) => (
            <motion.article
              key={service.id}
              variants={fadeInUp}
              className="group bg-[#FFFFFF]/70 border border-[#252725]/12 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#A65F40]/60 hover:shadow-[0_14px_32px_rgba(37,39,37,0.06)]"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DEC9]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#252725]/85 text-[#F1EBDD] text-[11px] font-semibold tracking-[0.18em] rounded-sm">
                    {service.number}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-display font-bold text-lg tracking-tight uppercase text-[#252725] group-hover:text-[#A65F40] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#252725]/75 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="pt-2 space-y-1.5">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-xs text-[#252725]/80 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A8AA87]" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquireService(service.shortTitle)}
                  className="w-full inline-flex items-center justify-between px-4 py-3 border border-[#252725]/20 text-xs font-semibold tracking-[0.15em] uppercase text-[#252725] rounded-sm hover:bg-[#252725] hover:text-[#F1EBDD] transition-colors min-h-[44px] cursor-pointer"
                >
                  ENQUIRE ABOUT THIS SERVICE
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
