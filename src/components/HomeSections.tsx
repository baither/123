import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BudgetChart } from './BudgetChart';
import type { BudgetItem } from '../data/jasnoData';

interface HomeSectionsProps {
  onNavigate: (sectionId: string) => void;
  onSelectProject: (projectId: BudgetItem['id']) => void;
}

const PRIORITIES = [
  {
    number: '01',
    tag: 'JAVNI NOVAC',
    quote: 'Svaka marka mora imati jasan trag.',
    target: 'program-01',
    linkLabel: 'Pogledaj stub: Transparentnost',
    accentBg: 'bg-[#FFFFFF]',
    accentBorder: 'border-t-4 border-t-[#142D48]',
  },
  {
    number: '02',
    tag: 'DIGITALNA DRŽAVA',
    quote: 'Manje papira. Manje čekanja. Više vremena.',
    target: 'program-02',
    linkLabel: 'Pogledaj stub: Digitalizacija',
    accentBg: 'bg-[#142D48] text-[#FFFFFF]',
    accentBorder: 'border-t-4 border-t-[#E9B938]',
  },
  {
    number: '03',
    tag: 'DOSTUPNE USLUGE',
    quote: 'Zdravstvena i mentalna podrška koja je dostupna svima.',
    target: 'program-03',
    linkLabel: 'Pogledaj stub: Mentalno zdravlje',
    accentBg: 'bg-[#FFFFFF]',
    accentBorder: 'border-t-4 border-t-[#8B9299]',
  },
];

export const HomeSections: React.FC<HomeSectionsProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  return (
    <>
      {/* Introductory Editorial Statement */}
      <section id="uvod" className="bg-[#F5F3ED] py-20 sm:py-28 border-b border-[#142D48]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[2px] w-10 bg-[#E9B938]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#142D48]">
                Ne obećavamo. Dokazujemo.
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#142D48] leading-[1.1]">
              Ne tražimo da nam vjeruješ na riječ. Tražimo da provjeriš šta
              predlažemo.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Three Main Priorities */}
      <section className="bg-[#F5F3ED] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B9299] mb-2">
                Fokus reforme
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142D48]">
                Tri ključna prioriteta
              </h2>
            </div>
            <p className="text-sm text-[#20252B]/75 max-w-md">
              Konkretne promjene koje građani mogu provjeriti u svakodnevnom
              životu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIORITIES.map((item, idx) => {
              const isDark = item.number === '02';
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`group flex flex-col justify-between p-8 border border-[#142D48]/12 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.accentBg} ${item.accentBorder}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span
                        className={`text-xs font-bold uppercase tracking-[0.2em] ${
                          isDark ? 'text-[#E9B938]' : 'text-[#8B9299]'
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span
                        className={`font-display text-3xl font-extrabold ${
                          isDark ? 'text-[#FFFFFF]/20' : 'text-[#142D48]/15'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-2xl font-bold leading-snug mb-8 ${
                        isDark ? 'text-[#FFFFFF]' : 'text-[#142D48]'
                      }`}
                    >
                      „{item.quote}“
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className={`inline-flex items-center gap-2 text-sm font-bold tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B938] ${
                      isDark
                        ? 'text-[#E9B938] hover:text-[#FFFFFF]'
                        : 'text-[#142D48] hover:text-[#E9B938]'
                    }`}
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Pilot Project Budget Section */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-y border-[#142D48]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-[#F5F3ED] border border-[#142D48]/15 px-3.5 py-1.5 mb-5">
              <span className="h-2 w-2 bg-[#E9B938]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#142D48]">
                Prijedlog pilot-programa (nije postojeća budžetska alokacija)
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#142D48] uppercase leading-[1.08]">
              PROMJENE POČINJU KONKRETNIM KORACIMA.
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#20252B]/80 leading-relaxed">
              Predlažemo jednogodišnji pilot-projekat ukupne vrijednosti{' '}
              <strong className="text-[#142D48]">1.000.000 KM</strong>,
              usmjeren na tri mjerljive oblasti. Pređite mišem ili kliknite na
              pojedinu stavku za detalje alokacije.
            </p>
          </motion.div>

          <BudgetChart onSelectProject={onSelectProject} />

          <div className="mt-12 pt-8 border-t border-[#142D48]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#8B9299]">
              Napomena: Prikazani iznosi predstavljaju prijedlog pilot-budžeta za
              jednu godinu, a ne postojeću javnu alokaciju.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('projekti')}
              className="inline-flex items-center justify-center gap-2 bg-[#142D48] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] hover:bg-[#E9B938] hover:text-[#142D48] transition-colors cursor-pointer"
            >
              <span>Pogledaj prijedlog projekta</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Closing Homepage Statement */}
      <section className="bg-[#142D48] text-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-10"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E9B938] mb-4">
                Glavni slogan
              </p>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight uppercase">
                DA NE BUDE KASNO.
              </h2>
              <p className="mt-5 text-lg sm:text-xl text-[#F5F3ED]/85 leading-relaxed">
                JASNO počinje jednostavnim pitanjem: može li država bolje
                služiti svojim građanima?
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('nacela')}
              className="shrink-0 inline-flex items-center gap-3 bg-[#E9B938] px-7 py-4 text-sm sm:text-base font-bold text-[#142D48] hover:bg-[#d9aa2a] transition-colors cursor-pointer"
            >
              <span>Upoznaj našu viziju</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
};
