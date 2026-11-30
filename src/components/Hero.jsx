import { Calendar } from 'lucide-react';
import heroIllustration from '../assets/rashmi-hero.png';

const TAGLINE = 'Personalised guidance, handwritten notes, and patient mentoring for Classes 5–12 (ICSE & CBSE).';

export default function Hero({ onBookDemo }) {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden px-6 sm:px-12 lg:pl-20 lg:pr-0 pt-24 pb-12 lg:py-0">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
        <div className="lg:col-span-5 space-y-6 text-left z-10">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-[#C85A32]">
            Classes 5–12 &bull; ICSE &amp; CBSE
          </span>

          <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.1] text-[#1E2B45]">
            Rashmi&apos;s Academy
          </h1>

          <p className="text-lg sm:text-xl xl:text-2xl leading-relaxed text-[#3B4A63] max-w-xl">
            {TAGLINE}
          </p>

          <div className="pt-3">
            <button
              onClick={onBookDemo}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#C85A32] hover:bg-[#B24B26] active:scale-[0.99] text-white font-medium text-base sm:text-lg shadow-lg shadow-[#C85A32]/25 transition-all duration-200 cursor-pointer"
            >
              <Calendar size={20} />
              Book a free demo class
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex justify-center lg:justify-end items-center">
        <img
            src={heroIllustration}
            alt="Rashmi working at her desk with books and laptop"
            className="hidden lg:block absolute inset-0 w-full h-full object-cover object-right-bottom scale-90 origin-bottom-right pointer-events-none select-none"
        />
        </div>
      </div>
    </section>
  );
}