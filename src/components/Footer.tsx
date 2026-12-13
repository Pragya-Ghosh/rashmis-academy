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

  const handleTopClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTop();
  };

  return (
    <footer className="relative isolate w-full overflow-hidden bg-cream text-navy">
      {/* Delicate red-ink notebook double rule */}
      <div aria-hidden="true" className="w-full border-t border-pen/45">
        <div className="mt-[3px] w-full border-t border-pen/25" />
      </div>

      <div className="px-6 sm:px-12 lg:px-16 xl:px-24 pt-8 sm:pt-10 pb-6 sm:pb-8">
        <div className="lg:mx-[2vw] xl:mx-[4vw]">
          <div className="flex flex-col gap-6 pb-6 sm:pb-8 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-xl">
              <a
                href="#home"
                onClick={handleTopClick}
                className="inline-flex items-center gap-3.5 sm:gap-4 font-brand uppercase text-navy"
              >
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="-ml-1.5 h-13 w-13 sm:h-15 sm:w-15 object-contain mix-blend-multiply shrink-0"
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

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-steel text-pretty">
                Structured, patient English tuition for ICSE &amp; CBSE students in Classes 5–12.
              </p>

              <div aria-hidden="true" className="mt-3 inline-flex items-center gap-2.5 select-none">
                <span className="font-hand text-xl sm:text-2xl font-semibold text-pen -rotate-2">
                  See you in class!
                </span>
                <svg viewBox="0 0 64 24" fill="none" className="h-4 w-12 overflow-visible">
                  <path
                    d="M 2 15 C 18 11, 36 12, 56 8 M 48 4 L 58 8 L 50 14"
                    className="stroke-pen"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-navy/15 bg-paper-card/60 text-whatsapp transition-all duration-150 hover:-translate-y-0.5 hover:border-whatsapp/45 hover:bg-paper-card"
              >
                <WhatsAppIcon size={18} />
              </a>

              <a
                href={CONTACT_INFO.phoneCallHref}
                aria-label="Call Rashmi's Academy"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-navy/15 bg-paper-card/60 text-navy transition-all duration-150 hover:-translate-y-0.5 hover:border-navy/35 hover:bg-paper-card hover:text-terracotta-dark"
              >
                <Phone size={17} strokeWidth={2.1} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Send an email"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-navy/15 bg-paper-card/60 text-terracotta-dark transition-all duration-150 hover:-translate-y-0.5 hover:border-terracotta/45 hover:bg-paper-card hover:text-navy"
              >
                <Mail size={17} strokeWidth={2.1} aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit YouTube channel"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-navy/15 bg-paper-card/60 text-[#D90000] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D90000]/40 hover:bg-paper-card"
              >
                <Play size={16} fill="currentColor" className="ml-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-navy/15 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs sm:text-sm text-steel/85">
              &copy; {new Date().getFullYear()} Rashmi&apos;s Academy. All rights reserved.
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="stamp inline-flex h-10 items-center gap-1.5 bg-paper-card px-4 text-xs sm:text-sm font-semibold text-navy [--stamp-shadow:var(--color-blush-deep)] hover:bg-highlight cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp size={14} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}