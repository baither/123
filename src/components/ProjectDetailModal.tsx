import React from 'react';
import { BarChart3, Calendar, Check, Info, Target } from 'lucide-react';
import { Modal } from './Modal';
import { PROJECT_PROPOSALS, type ProjectProposal } from '../data/jasnoData';

interface ProjectDetailModalProps {
  projectId: ProjectProposal['id'] | null;
  onClose: () => void;
  onNavigateToContact: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  projectId,
  onClose,
  onNavigateToContact,
}) => {
  const project = PROJECT_PROPOSALS.find((p) => p.id === projectId) ?? null;

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project ? `${project.title} — ${project.budget}` : ''}
      subtitle={project?.tag}
      maxWidthClass="max-w-3xl"
    >
      {project && (
        <div className="space-y-8">
          {/* Disclaimer */}
          <div className="flex items-start gap-3 bg-[#F5F3ED] p-4 border-l-4 border-[#E9B938] text-xs sm:text-sm text-[#142D48]">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#142D48]" />
            <p className="font-medium">
              Ovo je prijedlog pilot-projekta sa ilustrativnim ciljevima i
              okvirima — nije realizovani projekat niti potvrđeni rezultat.
            </p>
          </div>

          <p className="text-base text-[#20252B] leading-relaxed">
            {project.summary}
          </p>

          {/* Objectives & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#142D48]/12 p-5 bg-[#FFFFFF]">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-4 w-4 text-[#E9B938]" />
                <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#142D48]">
                  Predloženi ciljevi
                </h4>
              </div>
              <ul className="space-y-3">
                {project.objectives.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-2.5 text-sm text-[#20252B]/85 leading-relaxed"
                  >
                    <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#142D48]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#142D48]/12 p-5 bg-[#F5F3ED]/60">
              <div className="flex items-center gap-2 mb-4">
                <Check className="h-4 w-4 text-[#142D48]" />
                <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#142D48]">
                  Očekivani ishodi
                </h4>
              </div>
              <ul className="space-y-3">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-[#20252B]/85 leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E9B938]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Metrics */}
          <div className="bg-[#142D48] text-[#FFFFFF] p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-[#E9B938]" />
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#E9B938]">
                Kako bi se mjerio uspjeh (ilustrativno)
              </h4>
            </div>
            <ul className="space-y-2.5">
              {project.metrics.map((metric) => (
                <li
                  key={metric}
                  className="flex items-start gap-2.5 text-sm text-[#F5F3ED]/90 leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E9B938]" />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-4 w-4 text-[#142D48]" />
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#142D48]">
                Predloženi vremenski okvir (12 mjeseci)
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.timeline.map((step) => (
                <div
                  key={step.phase}
                  className="border border-[#142D48]/12 p-4 bg-[#F5F3ED]/40"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#142D48]">
                      {step.phase}
                    </span>
                    <span className="text-xs font-semibold text-[#8B9299]">
                      {step.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#20252B]/85 leading-relaxed">
                    {step.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-[#142D48]/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateToContact();
              }}
              className="bg-[#E9B938] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#142D48] hover:bg-[#d9aa2a] transition-colors cursor-pointer"
            >
              Pošalji komentar na prijedlog
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-[#142D48]/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#142D48] hover:bg-[#F5F3ED] transition-colors cursor-pointer"
            >
              Zatvori
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
