import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BUDGET_DATA, type BudgetItem } from '../data/jasnoData';

interface BudgetChartProps {
  onSelectProject: (projectId: BudgetItem['id']) => void;
}

export const BudgetChart: React.FC<BudgetChartProps> = ({ onSelectProject }) => {
  const [activeId, setActiveId] = useState<BudgetItem['id']>('digitalizacija');

  const activeItem =
    BUDGET_DATA.find((item) => item.id === activeId) ?? BUDGET_DATA[0];

  // SVG Donut geometry
  const radius = 84;
  const circumference = 2 * Math.PI * radius;

  const segments = BUDGET_DATA.map((item, idx) => {
    const startPercent = BUDGET_DATA.slice(0, idx).reduce(
      (sum, prev) => sum + prev.percentage,
      0
    );
    const strokeLength = (item.percentage / 100) * circumference;
    const strokeOffset = -((startPercent / 100) * circumference);
    return {
      ...item,
      strokeLength,
      strokeOffset,
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Interactive Donut Visualization */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          <svg
            viewBox="0 0 220 220"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label="Vizualizacija prijedloga pilot-budžeta od 1.000.000 KM"
          >
            {/* Background track */}
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="#E6E2D8"
              strokeWidth="26"
            />
            {segments.map((seg) => {
              const isSelected = seg.id === activeId;
              return (
                <motion.circle
                  key={seg.id}
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isSelected ? 32 : 25}
                  strokeDasharray={`${seg.strokeLength} ${circumference}`}
                  strokeDashoffset={seg.strokeOffset}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  onMouseEnter={() => setActiveId(seg.id)}
                  onClick={() => setActiveId(seg.id)}
                  className="cursor-pointer transition-all duration-300"
                  style={{
                    filter: isSelected
                      ? 'drop-shadow(0 4px 12px rgba(20, 45, 72, 0.22))'
                      : 'none',
                  }}
                />
              );
            })}
          </svg>

          {/* Center readout */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B9299]">
              {activeItem.shortLabel}
            </span>
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#142D48] mt-1">
              {activeItem.amountFormatted}
            </span>
            <span className="text-xs font-bold text-[#E9B938] bg-[#142D48] px-2.5 py-0.5 mt-1.5">
              {activeItem.percentage}% pilot-budžeta
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Horizontal Bars + Explanation Panel */}
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-4">
          {BUDGET_DATA.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className={`w-full text-left p-4 sm:p-5 border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938] ${
                  isSelected
                    ? 'bg-[#FFFFFF] border-[#142D48] shadow-md'
                    : 'bg-[#FFFFFF]/65 border-[#142D48]/12 hover:bg-[#FFFFFF] hover:border-[#142D48]/40'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-block h-3 w-3 shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-display text-sm sm:text-base font-bold text-[#142D48]">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base sm:text-lg font-extrabold text-[#142D48]">
                      {item.amountFormatted}
                    </span>
                    <span className="text-xs font-semibold text-[#8B9299]">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>

                {/* Animated progress bar */}
                <div className="h-2.5 w-full bg-[#F5F3ED] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active explanation box */}
        <div className="bg-[#142D48] text-[#FFFFFF] p-6 border-l-4 border-[#E9B938]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9B938] mb-1.5">
                {activeItem.shortLabel} — {activeItem.amountFormatted}
              </p>
              <p className="text-sm sm:text-base text-[#FFFFFF]/90 leading-relaxed">
                {activeItem.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectProject(activeItem.id)}
              className="shrink-0 inline-flex items-center gap-2 bg-[#E9B938] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#142D48] hover:bg-[#d9aa2a] transition-colors cursor-pointer"
            >
              <span>Detalji prijedloga</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
