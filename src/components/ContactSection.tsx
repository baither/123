import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Info, Send } from 'lucide-react';
import { Modal } from './Modal';

interface FormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  topic: 'Opći upit',
  message: '',
};

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Molimo unesite vaše ime (najmanje 2 znaka).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Molimo unesite ispravnu email adresu.';
    }
    if (!values.topic.trim()) {
      nextErrors.topic = 'Molimo odaberite temu poruke.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        'Poruka treba sadržavati najmanje 10 znakova kako bismo razumjeli vaš upit.';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({ ...values });
    setSuccessModalOpen(true);
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <section
      id="kontakt"
      className="bg-[#FFFFFF] py-20 sm:py-28 border-t border-[#142D48]/10 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Headline & Demonstration Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8B9299] mb-3">
              Kontakt
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#142D48] uppercase leading-[1.08]">
              RAZGOVOR POČINJE PITANJEM.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#20252B]/80 leading-relaxed">
              Imate prijedlog, pitanje o programu ili komentar na naš
              pilot-projekat? Pošaljite poruku putem ovog demonstracijskog
              obrasca.
            </p>

            {/* Clearly marked demonstration placeholder contact info */}
            <div className="mt-10 bg-[#F5F3ED] p-6 border border-[#142D48]/12 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#142D48]">
                <Info className="h-4 w-4 text-[#E9B938]" />
                <span>Demonstracijski kontakt podaci</span>
              </div>

              <div className="space-y-3 text-sm text-[#20252B]/85">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8B9299]">
                    Sjedište (primjer prikaza)
                  </p>
                  <p className="font-medium text-[#142D48]">
                    Sarajevo, Bosna i Hercegovina — demonstracijska lokacija
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8B9299]">
                    Email (primjer prikaza)
                  </p>
                  <p className="font-medium text-[#142D48]">
                    kontakt@jasno-demo.example
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8B9299]">
                    Napomena
                  </p>
                  <p className="text-xs text-[#8B9299] leading-relaxed">
                    Ovo je prezentacijska web stranica fiktivnog pokreta. Poruke
                    se obrađuju lokalno u vašem pregledniku bez slanja na
                    server.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F5F3ED] p-6 sm:p-10 border border-[#142D48]/12 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#142D48] mb-2"
                  >
                    Ime
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Vaše ime i prezime"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full bg-[#FFFFFF] px-4 py-3 text-sm text-[#20252B] border transition-colors focus:outline-none focus:border-[#142D48] ${
                      errors.name ? 'border-red-600' : 'border-[#142D48]/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#142D48] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="ime@primjer.ba"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full bg-[#FFFFFF] px-4 py-3 text-sm text-[#20252B] border transition-colors focus:outline-none focus:border-[#142D48] ${
                      errors.email ? 'border-red-600' : 'border-[#142D48]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-bold uppercase tracking-wider text-[#142D48] mb-2"
                >
                  Tema poruke
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={values.topic}
                  onChange={handleChange}
                  className="w-full bg-[#FFFFFF] px-4 py-3 text-sm text-[#20252B] border border-[#142D48]/20 transition-colors focus:outline-none focus:border-[#142D48]"
                >
                  <option value="Opći upit">Opći upit</option>
                  <option value="Program i politike">Program i politike</option>
                  <option value="Pilot projekat (1.000.000 KM)">
                    Pilot projekat (1.000.000 KM)
                  </option>
                  <option value="Prijedlog ili kritika">
                    Prijedlog ili kritika
                  </option>
                </select>
                {errors.topic && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#142D48] mb-2"
                >
                  Poruka
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Napišite vaše pitanje ili prijedlog..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full bg-[#FFFFFF] px-4 py-3 text-sm text-[#20252B] border transition-colors focus:outline-none focus:border-[#142D48] resize-y ${
                    errors.message ? 'border-red-600' : 'border-[#142D48]/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#8B9299]">
                  Demonstracijski obrazac — podaci se ne pohranjuju na server.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#142D48] px-7 py-3.5 text-sm font-bold text-[#FFFFFF] hover:bg-[#E9B938] hover:text-[#142D48] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B938]"
                >
                  <span>Pošalji poruku</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        title="Poruka zaprimljena"
        subtitle="Demonstracijski prikaz"
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-5">
          <div className="flex items-start gap-3.5 bg-[#F5F3ED] p-4 border-l-4 border-[#E9B938]">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-[#142D48]" />
            <p className="text-base font-semibold text-[#142D48]">
              Hvala na poruci. Ovo je demonstracijski kontakt obrazac.
            </p>
          </div>

          {submittedData && (
            <div className="space-y-2 text-sm text-[#20252B]/80 border border-[#142D48]/10 p-4">
              <p>
                <strong className="text-[#142D48]">Ime:</strong>{' '}
                {submittedData.name}
              </p>
              <p>
                <strong className="text-[#142D48]">Email:</strong>{' '}
                {submittedData.email}
              </p>
              <p>
                <strong className="text-[#142D48]">Tema:</strong>{' '}
                {submittedData.topic}
              </p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setSuccessModalOpen(false)}
              className="bg-[#142D48] px-6 py-2.5 text-sm font-bold text-[#FFFFFF] hover:bg-[#E9B938] hover:text-[#142D48] transition-colors cursor-pointer"
            >
              Zatvori
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
};
