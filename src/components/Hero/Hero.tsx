import { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import heroIllustration from '../../assets/rashmi-hero.png';
import { WHATSAPP_DISPLAY, WHATSAPP_LINK, WhatsAppIcon } from './WhatsAppContact';
import TestimonialCard from './TestimonialCard';

interface HeroProps {
  onBookDemo?: () => void;
}

export default function Hero({ onBookDemo }: HeroProps) {
  const [showWhatsApp, setShowWhatsApp] = useState<boolean>(false);

  const handleDemoClick = () => {
    setShowWhatsApp(true);
    onBookDemo?.();
  };

  return (
    <section className="relative isolate w-full min-h-dvh flex items-center overflow-hidden px-6 sm:px-12 lg:pl-24 lg:pr-12 pt-28 pb-12 lg:pt-16 lg:pb-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-64 -top-48 h-[42rem] w-[42rem] rounded-full bg-[#B9C6F2]/50 blur-[135px]" />
        <div className="absolute bottom-[-10rem] left-[10%] h-[34rem] w-[34rem] rounded-full bg-[#C9B8F0]/40 blur-[135px]" />
        <div className="hidden lg:block absolute right-[10%] top-[8%] aspect-square w-[min(56vw,58rem)] rounded-full bg-[#F28C6B]/40 blur-[125px]" />
      </div>

      <img
        src={heroIllustration}
        alt="Rashmi working at her desk with books and laptop"
        className="hidden lg:block absolute bottom-0 lg:right-[calc(4.5rem+1vw)] xl:right-[calc(4.5rem+2vw)] h-[84dvh] w-auto max-w-[100%] object-contain object-right-bottom pointer-events-none select-none"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-7 lg:ml-[2vw] xl:ml-[4vw] lg:mt-10 text-left z-10 flex flex-col items-start">
          <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight text-[#1E2B45] lg:whitespace-nowrap">
            Rashmi&apos;s Academy
          </h1>

          <p className="mt-9 text-lg sm:text-xl 2xl:text-2xl leading-[1.68] text-[#2F3E56] max-w-[36rem] text-pretty">
            <span className="font-semibold text-[#C85A32]">English Tuition for Classes 5–12 (ICSE &amp; CBSE):</span>
            {' '} Inspiring lifelong learning. Clear explanations, patient doubt-clearing, and structured weekly practice. 
          </p>

          <div className="mt-11 min-h-14 flex items-center">
            {!showWhatsApp ? (
              <button
                type="button"
                onClick={handleDemoClick}
                className="inline-flex h-14 items-center gap-2.5 px-7 rounded-xl bg-[#C85A32] hover:bg-[#B24B26] hover:-translate-y-0.5 active:translate-y-0 text-white font-semibold text-base sm:text-lg transition-all duration-200 cursor-pointer"
              >
                <Calendar size={20} />
                Book a free demo class
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center gap-3 pl-3 pr-7 rounded-xl bg-[#1E2B45] hover:bg-[#2B3D61] hover:-translate-y-0.5 active:translate-y-0 text-[#F8EDE3] font-semibold text-base sm:text-lg tracking-wide transition-all duration-200"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <WhatsAppIcon size={20} />
                  </span>
                  <span>{WHATSAPP_DISPLAY}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowWhatsApp(false)}
                  aria-label="Back to the demo class button"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1E2B45]/15 text-[#1E2B45]/70 hover:text-[#C85A32] hover:border-[#C85A32]/40 hover:bg-white/60 transition-colors duration-200 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="w-full max-w-[30rem] mt-16">
            <TestimonialCard />
          </div>
        </div>

        <img
          src={heroIllustration}
          alt=""
          aria-hidden="true"
          className="lg:hidden mx-auto w-full max-w-sm pointer-events-none select-none"
        />
      </div>
    </section>
  );
}