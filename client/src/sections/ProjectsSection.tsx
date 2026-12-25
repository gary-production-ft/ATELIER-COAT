import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../config/business';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { fadeInUp } from '../animations/motion';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Interior',
  'Exterior',
  'Texture & Decorative',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(selectedCategory));

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-t border-[#252725]/15"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3">
            03 — Selected Projects
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725]">
            RECENT TRANSFORMATIONS
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase rounded-sm transition-colors min-h-[40px] cursor-pointer ${
                  active
                    ? 'bg-[#252725] text-[#F1EBDD]'
                    : 'bg-[#FFFFFF]/60 text-[#252725]/75 border border-[#252725]/15 hover:border-[#A65F40]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetrical Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {filtered.map((project, index) => {
          const isWide = index % 3 === 0;
          return (
            <motion.article
              key={project.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className={`${
                isWide ? 'md:col-span-7' : 'md:col-span-5'
              } group bg-[#FFFFFF]/70 border border-[#252725]/12 rounded-sm overflow-hidden flex flex-col justify-between`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DEC9]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#252725]/85 text-[#F1EBDD] text-xs font-semibold tracking-[0.18em] rounded-sm">
                  {project.number}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {project.category.map((c) => (
                      <span
                        key={c}
                        className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A65F40]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[#252725]/60">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.location}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-[#252725] uppercase">
                  {project.title}
                </h3>
                <p className="text-sm text-[#252725]/75 leading-relaxed">{project.description}</p>
                <p className="text-xs font-medium text-[#252725]/60 pt-1">
                  {project.finishDetails}
                </p>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#252725] hover:text-[#A65F40] transition-colors cursor-pointer"
                  >
                    View Project Details
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Expandable Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#252725]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F1EBDD] text-[#252725] max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-sm border border-[#252725]/20 p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A65F40]">
                    Project {activeProject.number} • {activeProject.category.join(' / ')}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase mt-1">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setActiveProject(null)}
                  className="w-10 h-10 rounded-sm border border-[#252725]/20 flex items-center justify-center hover:bg-[#252725] hover:text-[#F1EBDD] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activeProject.beforeImage && activeProject.afterImage ? (
                <BeforeAfterSlider
                  beforeImage={activeProject.beforeImage}
                  afterImage={activeProject.afterImage}
                  className="aspect-[16/10]"
                />
              ) : (
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full aspect-[16/10] object-cover rounded-sm"
                />
              )}

              <div className="space-y-3">
                <p className="text-base text-[#252725]/85 leading-relaxed">
                  {activeProject.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#252725]/15 text-sm">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#252725]/60">
                      Location
                    </span>
                    <span className="font-medium">{activeProject.location}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#252725]/60">
                      Finish Specification
                    </span>
                    <span className="font-medium">{activeProject.finishDetails}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
