import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 110]);

  return (
    <section
      id="pocetna"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#142D48] text-[#FFFFFF]"
    >
      {/* Cinematic background photograph with subtle parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/hero-sarajevo.jpg"
          alt="Moderna javna arhitektura u Sarajevu u sumrak"
          className="h-[115%] w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142D48]/95 via-[#142D48]/80 to-[#142D48]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142D48] via-transparent to-[#142D48]/40" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 border border-[#E9B938]/40 bg-[#142D48]/60 px-3.5 py-1.5 mb-8"
          >
            <span className="h-2 w-2 bg-[#E9B938]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9B938]">
              Građanski reformski pokret — BiH
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.03] uppercase"
          >
            DRŽAVA TREBA RADITI ZA{' '}
            <span className="text-[#E9B938]">TEBE</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-7 max-w-2xl text-lg sm:text-xl text-[#F5F3ED]/90 leading-relaxed font-normal"
          >
            Vrijeme je za institucije koje služe građanima. Za javni novac koji
            ima jasan trag. Za sistem u kojem sposobnost vrijedi više od
            poznanstva.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('program')}
              className="group inline-flex items-center gap-3 bg-[#E9B938] px-7 py-4 text-sm sm:text-base font-bold text-[#142D48] tracking-wide transition-all duration-200 hover:bg-[#d9aa2a] hover:shadow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938] cursor-pointer"
            >
              <span>Upoznaj naš program</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('uvod')}
              className="inline-flex items-center gap-2 border border-[#FFFFFF]/35 bg-[#FFFFFF]/5 px-7 py-4 text-sm sm:text-base font-semibold text-[#FFFFFF] tracking-wide transition-all duration-200 hover:bg-[#FFFFFF]/15 hover:border-[#FFFFFF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938] cursor-pointer"
            >
              <span>Šta je JASNO?</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => onNavigate('uvod')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        aria-label="Pomakni se na sljedeću sekciju"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#F5F3ED]/70 hover:text-[#E9B938] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B938]"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
          Istraži
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  );
};
