import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, PRINCIPLES } from '../data/jasnoData';

export const PrinciplesAndAboutSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="nacela"
      className="bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#142D48]/10 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Core Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8B9299] mb-3">
              Naša načela
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#142D48] uppercase leading-[1.08]">
              JASNO. BEZ KOMPLIKOVANJA.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l-2 lg:border-[#E9B938] lg:pl-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B9299] mb-2">
              Temeljna filozofija
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#142D48] leading-snug">
              Država postoji zbog građana, a ne građani zbog države.
            </p>
          </div>
        </motion.div>

        {/* 5 Principles Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
          {PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between bg-[#F5F3ED] p-6 border border-[#142D48]/10 hover:border-[#142D48]/40 transition-colors"
            >
              <div>
                <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E9B938] bg-[#142D48] px-2 py-1 inline-block mb-5">
                  {principle.index}
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#142D48] mb-2.5">
                  {principle.title}
                </h3>
              </div>
              <p className="text-sm text-[#20252B]/85 leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* O nama / Šta nas razlikuje? */}
        <div
          id="o-nama"
          className="scroll-mt-24 bg-[#142D48] text-[#FFFFFF] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E9B938] mb-3">
              O nama
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
              ŠTA NAS RAZLIKUJE?
            </h3>
          </div>
          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#FFFFFF]/15 pt-6 lg:pt-0 lg:pl-10">
            <p className="text-lg sm:text-2xl text-[#F5F3ED] font-medium leading-relaxed">
              Ne gradimo priču na velikim obećanjima. Naš pristup počinje
              konkretnim problemima, mjerljivim ciljevima i javnom odgovornošću.
            </p>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8B9299] mb-2">
              Pitanja i odgovori
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142D48]">
              Česta pitanja
            </h3>
          </div>

          <div className="divide-y divide-[#142D48]/12 border-y border-[#142D48]/12">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#142D48] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938]"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#142D48]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#142D48] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E9B938]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm sm:text-base text-[#20252B]/80 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
