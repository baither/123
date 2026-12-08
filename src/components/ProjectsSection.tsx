import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import { PROJECT_PROPOSALS, type ProjectProposal } from '../data/jasnoData';

interface ProjectsSectionProps {
  onSelectProject: (projectId: ProjectProposal['id']) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  return (
    <section
      id="projekti"
      className="bg-[#F5F3ED] py-20 sm:py-28 border-t border-[#142D48]/10 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl mb-14"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8B9299] mb-3">
            Projekti
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#142D48] uppercase leading-[1.08]">
            1.000.000 KM. TRI PRIORITETA. JASAN PLAN.
          </h2>
          <div className="mt-5 inline-flex items-start gap-2.5 bg-[#FFFFFF] border border-[#142D48]/15 px-4 py-3 text-xs sm:text-sm text-[#20252B]/85">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#142D48]" />
            <span>
              Svaki od tri ključna projekta ima jasno definisane ciljeve,
              očekivane ishode, načine mjerenja uspjeha i vremenski okvir od 12
              mjeseci. Kliknite na bilo koju karticu za detaljan plan.
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECT_PROPOSALS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group text-left flex flex-col justify-between bg-[#FFFFFF] p-8 border border-[#142D48]/12 border-t-4 border-t-[#142D48] transition-all duration-300 hover:-translate-y-1.5 hover:border-t-[#E9B938] hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8B9299]">
                    {project.tag}
                  </span>
                  <span className="bg-[#F5F3ED] px-2.5 py-1 text-xs font-extrabold text-[#142D48]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-[#142D48] tracking-tight">
                  {project.title}
                </h3>
                <p className="font-display text-3xl font-extrabold text-[#E9B938] mt-1 mb-5">
                  {project.budget}
                </p>

                <p className="text-sm sm:text-base text-[#20252B]/80 leading-relaxed mb-8">
                  {project.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#142D48]/10 flex items-center justify-between text-sm font-bold text-[#142D48] group-hover:text-[#142D48]">
                <span>Otvori detalje projekta</span>
                <span className="flex h-8 w-8 items-center justify-center bg-[#F5F3ED] group-hover:bg-[#E9B938] transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
