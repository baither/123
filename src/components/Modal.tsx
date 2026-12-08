import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#142D48]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto bg-[#FFFFFF] text-[#20252B] shadow-2xl border border-[#142D48]/10`}
          >
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[#142D48]/10 bg-[#FFFFFF]/95 backdrop-blur-md px-6 py-5 sm:px-8">
              <div>
                {subtitle && (
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B9299] mb-1">
                    {subtitle}
                  </p>
                )}
                {title && (
                  <h3
                    id="modal-title"
                    className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#142D48]"
                  >
                    {title}
                  </h3>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Zatvori prozor"
                className="shrink-0 p-2 text-[#20252B] hover:text-[#142D48] hover:bg-[#F5F3ED] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-7">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
