import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Modal } from './Modal';
import { JasnoLogo } from './JasnoLogo';

interface UpoznajJasnoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const UpoznajJasnoModal: React.FC<UpoznajJasnoModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const jumpTo = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      onNavigate(sectionId);
    }, 150);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upoznaj pokret JASNO"
      subtitle="Građanski reformski pokret — BiH"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between bg-[#F5F3ED] p-5 border border-[#142D48]/10">
          <JasnoLogo variant="dark" className="h-9 w-auto" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#142D48] bg-[#E9B938] px-3 py-1">
            Da ne bude kasno.
          </span>
        </div>

        <div className="space-y-3">
          <h4 className="font-display text-xl font-extrabold text-[#142D48]">
            Država postoji zbog građana, a ne građani zbog države.
          </h4>
          <p className="text-sm sm:text-base text-[#20252B]/85 leading-relaxed">
            JASNO je građanski reformski pokret usmjeren na transparentnost
            javne potrošnje, efikasne javne institucije, digitalizaciju
            administrativnih usluga, dostupnu podršku mentalnom zdravlju i
            stvaranje boljih prilika za mlade u Bosni i Hercegovini.
          </p>
          <p className="text-sm font-semibold text-[#142D48]">
            Ne obećavamo. Dokazujemo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => jumpTo('program')}
            className="flex items-center justify-between bg-[#142D48] text-[#FFFFFF] p-4 text-left hover:bg-[#1e3f63] transition-colors cursor-pointer"
          >
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E9B938] font-bold">
                01
              </p>
              <p className="font-display font-bold text-sm">
                Istraži naš program
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#E9B938]" />
          </button>

          <button
            type="button"
            onClick={() => jumpTo('projekti')}
            className="flex items-center justify-between bg-[#F5F3ED] text-[#142D48] border border-[#142D48]/15 p-4 text-left hover:border-[#142D48] transition-colors cursor-pointer"
          >
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8B9299] font-bold">
                02
              </p>
              <p className="font-display font-bold text-sm">
                Pilot-projekat (1.000.000 KM)
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#142D48]" />
          </button>

          <button
            type="button"
            onClick={() => jumpTo('nacela')}
            className="flex items-center justify-between bg-[#F5F3ED] text-[#142D48] border border-[#142D48]/15 p-4 text-left hover:border-[#142D48] transition-colors cursor-pointer"
          >
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8B9299] font-bold">
                03
              </p>
              <p className="font-display font-bold text-sm">Naša načela i FAQ</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#142D48]" />
          </button>

          <button
            type="button"
            onClick={() => jumpTo('kontakt')}
            className="flex items-center justify-between bg-[#E9B938] text-[#142D48] p-4 text-left hover:bg-[#d9aa2a] transition-colors cursor-pointer"
          >
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#142D48]/75 font-bold">
                04
              </p>
              <p className="font-display font-bold text-sm">Postavi pitanje</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#142D48]" />
          </button>
        </div>
      </div>
    </Modal>
  );
};
