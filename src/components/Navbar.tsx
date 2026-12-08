import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { JasnoLogo } from './JasnoLogo';
import { NAV_ITEMS } from '../data/jasnoData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenUpoznaj: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenUpoznaj,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#142D48]/10 shadow-sm py-3'
          : 'bg-[#142D48]/35 backdrop-blur-[2px] border-b border-[#FFFFFF]/10 py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#pocetna"
          onClick={(e) => handleLinkClick(e, 'pocetna')}
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B938]"
          aria-label="JASNO — Početna"
        >
          <JasnoLogo
            variant={scrolled ? 'dark' : 'light'}
            className="h-8 sm:h-9 w-auto transition-transform duration-200 hover:scale-[1.02]"
          />
        </a>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Glavna navigacija">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`group relative py-1.5 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B938] ${
                  scrolled
                    ? isActive
                      ? 'text-[#142D48] font-semibold'
                      : 'text-[#20252B] hover:text-[#142D48]'
                    : isActive
                    ? 'text-[#E9B938] font-semibold'
                    : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#E9B938] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenUpoznaj}
            className="ml-2 bg-[#E9B938] px-5 py-2.5 text-sm font-bold text-[#142D48] tracking-wide transition-all duration-200 hover:bg-[#d9aa2a] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D48] cursor-pointer"
          >
            Upoznaj JASNO
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onOpenUpoznaj}
            className="bg-[#E9B938] px-3.5 py-2 text-xs font-bold text-[#142D48] tracking-wide transition-colors hover:bg-[#d9aa2a] cursor-pointer"
          >
            Upoznaj JASNO
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Zatvori meni' : 'Otvori meni'}
            className={`p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938] cursor-pointer ${
              scrolled
                ? 'text-[#142D48] hover:bg-[#F5F3ED]'
                : 'text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#FFFFFF] border-t border-[#142D48]/10 shadow-xl"
          >
            <nav className="flex flex-col px-4 py-5 space-y-1" aria-label="Mobilna navigacija">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex items-center justify-between px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F5F3ED] text-[#142D48] border-l-4 border-[#E9B938]'
                        : 'text-[#20252B] hover:bg-[#F5F3ED]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
