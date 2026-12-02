import type { MouseEvent } from 'react';
import { ArrowUp, Mail, Phone, Play } from 'lucide-react';
import logo from '../assets/logo.png';
import { CONTACT_INFO } from './Contact/contactData';
import { WhatsAppIcon } from './Hero/WhatsAppContact';

export default function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const handleBrandClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTop();
  };

  return (
    <footer className="relative isolate w-full overflow-hidden border-t border-navy/10 bg-white/65 backdrop-blur-xl px-6 sm:px-12 lg:px-16 xl:px-24 pt-10 sm:pt-14 pb-8 sm:pb-10 text-navy">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-periwinkle/35 blur-[120px]" />
        <div
          className="absolute -right-32 top-0 h-72 w-72 rounded-full opacity-25 blur-[120px]"
          style={{ background: 'var(--color-coral)' }}
        />
      </div>

      <div className="lg:mx-[2vw] xl:mx-[4vw]">
        <div className="flex flex-col gap-7 pb-8 sm:pb-10 md:flex-row md:items-end md:justify-between md:gap-10 lg:gap-16">
          <div className="min-w-0 flex-1 max-w-2xl">
            <a
              href="#home"
              onClick={handleBrandClick}
              className="inline-flex items-center gap-3.5 sm:gap-4 font-brand uppercase text-navy"
            >
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="-ml-1.5 h-14 w-14 sm:h-16 sm:w-16 object-contain mix-blend-multiply shrink-0"
              />
              <span className="flex flex-col leading-[1.1]">
                <span className="text-xl sm:text-2xl font-bold tracking-[0.12em]">
                  Rashmi&apos;s
                </span>
                <span className="text-xs sm:text-sm font-semibold tracking-[0.34em] text-navy/80">
                  Academy
                </span>
              </span>
            </a>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-steel text-pretty">
              Structured, patient English tuition for ICSE &amp; CBSE students in Classes 5–12—focused on grammar clarity, literature depth, and confident writing.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white/85 text-whatsapp shadow-[0_6px_16px_-8px_rgba(30,43,69,0.25)] hover:border-whatsapp/40 hover:-translate-y-0.5 transition-all"
            >
              <WhatsAppIcon size={18} />
            </a>

            <a
              href={CONTACT_INFO.phoneCallHref}
              aria-label="Call Rashmi's Academy"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white/85 text-navy shadow-[0_6px_16px_-8px_rgba(30,43,69,0.25)] hover:border-terracotta/40 hover:text-terracotta-dark hover:-translate-y-0.5 transition-all"
            >
              <Phone size={17} strokeWidth={2.1} aria-hidden="true" />
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              aria-label="Send an email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white/85 text-terracotta-dark shadow-[0_6px_16px_-8px_rgba(30,43,69,0.25)] hover:border-terracotta/40 hover:-translate-y-0.5 transition-all"
            >
              <Mail size={17} strokeWidth={2.1} aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit YouTube channel"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white/85 text-[#D90000] shadow-[0_6px_16px_-8px_rgba(30,43,69,0.25)] hover:border-[#D90000]/35 hover:-translate-y-0.5 transition-all"
            >
              <Play size={16} fill="currentColor" className="ml-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-navy/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs sm:text-sm text-steel/80">
            &copy; {new Date().getFullYear()} Rashmi&apos;s Academy. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-navy/12 bg-white/80 px-4 text-xs sm:text-sm font-semibold text-navy hover:border-terracotta/40 hover:text-terracotta-dark transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}