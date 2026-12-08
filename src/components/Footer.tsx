import React from 'react';
import { JasnoLogo } from './JasnoLogo';
import { NAV_ITEMS } from '../data/jasnoData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenUpoznaj: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenUpoznaj,
}) => {
  return (
    <footer className="bg-[#142D48] text-[#FFFFFF] border-t border-[#FFFFFF]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFFFFF]/15">
          {/* Brand & Slogans */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#pocetna"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('pocetna');
              }}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B938]"
              aria-label="JASNO — Povratak na početak"
            >
              <JasnoLogo variant="light" className="h-9 w-auto" />
            </a>
            <p className="font-display text-xl font-bold text-[#E9B938]">
              Da ne bude kasno.
            </p>
            <p className="text-sm text-[#F5F3ED]/80 max-w-sm leading-relaxed">
              Država postoji zbog građana, a ne građani zbog države. Ne
              obećavamo. Dokazujemo.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9B938] mb-4">
              Navigacija
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-sm text-[#F5F3ED]/80 hover:text-[#E9B938] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Manifesto CTA */}
          <div className="md:col-span-3 flex flex-col justify-between items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9B938] mb-4">
                Sažetak pokreta
              </p>
              <p className="text-sm text-[#F5F3ED]/75 leading-relaxed mb-5">
                Pregledajte ključne principe i ciljeve pokreta JASNO na jednom
                mjestu.
              </p>
              <button
                type="button"
                onClick={onOpenUpoznaj}
                className="bg-[#E9B938] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#142D48] hover:bg-[#d9aa2a] transition-colors cursor-pointer"
              >
                Upoznaj JASNO
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F3ED]/60">
          <p>
            JASNO — Fiktivni građanski reformski pokret (vizualna i konceptualna
            demonstracija).
          </p>
          <p>Bosna i Hercegovina · 2026</p>
        </div>
      </div>
    </footer>
  );
};
