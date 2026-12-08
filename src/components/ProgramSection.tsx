import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { POLICY_PILLARS, type ProjectProposal } from '../data/jasnoData';

interface ProgramSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectProject: (projectId: ProjectProposal['id']) => void;
}

export const ProgramSection: React.FC<ProgramSectionProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  return (
    <section id="program" className="bg-[#F5F3ED]">
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8B9299] mb-3">
              Naš program
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#142D48] uppercase">
              Pet stubova reforme.
            </h2>
          </div>

          {/* Quick-jump pillar navigation */}
          <div className="flex flex-wrap gap-2">
            {POLICY_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onNavigate(pillar.id)}
                className="border border-[#142D48]/20 bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold text-[#142D48] hover:bg-[#142D48] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {pillar.number} · {pillar.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alternating Light and Dark Editorial Pillar Blocks */}
      <div>
        {POLICY_PILLARS.map((pillar) => {
          const isDark = pillar.theme === 'dark';
          const isCream = pillar.theme === 'cream';

          const bgClass = isDark
            ? 'bg-[#20252B] text-[#FFFFFF]'
            : isCream
            ? 'bg-[#F5F3ED] text-[#20252B]'
            : 'bg-[#FFFFFF] text-[#20252B]';

          return (
            <div
              key={pillar.id}
              id={pillar.id}
              className={`${bgClass} border-t border-[#142D48]/10 py-16 sm:py-24 scroll-mt-20`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                >
                  {/* Large Editorial Number & Title */}
                  <div className="lg:col-span-5">
                    <div className="flex items-baseline gap-4 mb-4">
                      <span
                        className={`font-display text-5xl sm:text-7xl font-extrabold tracking-tight ${
                          isDark ? 'text-[#E9B938]' : 'text-[#142D48]/20'
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <span
                        className={`text-xs font-bold uppercase tracking-[0.22em] ${
                          isDark ? 'text-[#FFFFFF]/70' : 'text-[#8B9299]'
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-2xl sm:text-4xl font-extrabold leading-tight ${
                        isDark ? 'text-[#FFFFFF]' : 'text-[#142D48]'
                      }`}
                    >
                      {pillar.headline}
                    </h3>

                    {pillar.relatedProjectId && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProject(pillar.relatedProjectId!)
                        }
                        className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 border transition-colors cursor-pointer ${
                          isDark
                            ? 'border-[#E9B938]/50 text-[#E9B938] hover:bg-[#E9B938] hover:text-[#142D48]'
                            : 'border-[#142D48]/25 text-[#142D48] hover:bg-[#142D48] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <span>Pogledaj povezani pilot-prijedlog</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Policy Points */}
                  <div className="lg:col-span-7">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-3.5 p-5 border ${
                            isDark
                              ? 'border-[#FFFFFF]/10 bg-[#FFFFFF]/5'
                              : 'border-[#142D48]/10 bg-[#F5F3ED]/60'
                          }`}
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#E9B938] text-[#142D48]">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </span>
                          <span
                            className={`text-sm sm:text-base leading-relaxed font-medium ${
                              isDark ? 'text-[#F5F3ED]' : 'text-[#20252B]'
                            }`}
                          >
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Constitutional & Administrative Competency Note */}
      <div className="bg-[#FFFFFF] border-t border-[#142D48]/10 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 text-xs sm:text-sm text-[#8B9299]">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#142D48]" />
            <p>
              Napomena: Implementacija predloženih mjera zavisi od važećih
              ustavnih i administrativnih nadležnosti u Bosni i Hercegovini.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
