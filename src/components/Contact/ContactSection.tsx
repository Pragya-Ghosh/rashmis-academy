import { useEffect, useRef, useState } from 'react';
import { CONTACT_INFO, type ContactConfig } from './contactData';
import ContactCards from './ContactCards';

interface ContactSectionProps {
  info?: ContactConfig;
}

function CallingDoodle() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-in={seen}
      aria-hidden="true"
      className="contact-doodle pointer-events-none select-none hidden lg:block mt-7 xl:mt-8"
    >
      <div className="relative w-full max-w-[16.5rem] xl:max-w-[18rem]">
        <span className="doodle-say-hi font-hand text-xl xl:text-[1.35rem] font-semibold text-pen absolute left-[7.1rem] xl:left-[7.75rem] top-[4.85rem] xl:top-[5.3rem] -rotate-6">
          Say hi!
        </span>

        <svg
          viewBox="0 0 250 155"
          fill="none"
          className="h-auto w-full overflow-visible"
        >
          {/* Hand-drawn smiley face */}
          <path
            d="M 66 46 C 89 45, 105 62, 104 84 C 103 106, 86 122, 65 122 C 44 122, 28 105, 29 83 C 30 61, 45 47, 66 46 Z"
            className="doodle-draw doodle-face stroke-pen"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          {/* Happy arched eyes */}
          <path
            d="M 49 75 Q 54 69 59 75"
            className="doodle-draw doodle-feature stroke-pen"
            strokeWidth="2.4"
            strokeLinecap="round"
            pathLength={1}
          />
          <path
            d="M 73 75 Q 78 69 83 75"
            className="doodle-draw doodle-feature stroke-pen"
            strokeWidth="2.4"
            strokeLinecap="round"
            pathLength={1}
          />
          {/* Sketchy blush strokes on cheeks */}
          <path
            d="M 43 87 L 40 92 M 48 88 L 45 93 M 85 87 L 82 92 M 90 88 L 87 93"
            className="doodle-draw doodle-feature stroke-pen"
            strokeWidth="1.9"
            strokeLinecap="round"
            pathLength={1}
          />
          {/* Warm smile */}
          <path
            d="M 50 93 C 56 105, 76 105, 82 93"
            className="doodle-draw doodle-feature stroke-pen"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={1}
          />

          {/* Classic telephone handset */}
          <path
            d="M 124 42 C 120 34, 128 26, 138 28 L 143 36 C 144 39, 141 42, 138 43 C 141 50, 147 56, 154 59 C 155 56, 158 53, 161 54 L 169 59 C 171 69, 163 77, 155 73 C 139 66, 131 58, 124 42 Z"
            className="doodle-draw doodle-phone stroke-pen"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          {/* Ringing sound waves */}
          <path
            d="M 162 27 C 169 28, 174 33, 175 40"
            className="doodle-wave-1 stroke-pen"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 168 19 C 179 21, 185 28, 186 38"
            className="doodle-wave-2 stroke-pen"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Little four-point sparkles */}
          <path
            d="M 22 33 Q 22 40 29 40 Q 22 40 22 47 Q 22 40 15 40 Q 22 40 22 33"
            className="doodle-sparkle doodle-sparkle-1 stroke-pen"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 197 56 Q 197 61 202 61 Q 197 61 197 66 Q 197 61 192 61 Q 197 61 197 56"
            className="doodle-sparkle doodle-sparkle-2 stroke-pen"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Loop-de-loop arrow pointing toward the contact rows */}
          <path
            d="M 94 126 C 120 144, 150 142, 164 128 C 172 120, 164 110, 156 117 C 149 123, 158 135, 182 132 C 200 130, 218 122, 236 111"
            className="doodle-draw doodle-arrow-line stroke-pen"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          <path
            d="M 225 109 L 238 110 L 232 122"
            className="doodle-draw doodle-arrow-head stroke-pen"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
        </svg>
      </div>
    </div>
  );
}

export default function ContactSection({ info = CONTACT_INFO }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate w-full scroll-mt-20 overflow-hidden bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 px-6 sm:px-12 lg:px-16 xl:px-24"
    >
      <div className="lg:mx-[2vw] xl:mx-[4vw]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-[0.95rem] md:text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta-dark lg:text-terracotta">
              Get in Touch
            </p>

            <h2
              id="contact-heading"
              className="mt-2.5 font-display text-3xl sm:text-4xl xl:text-[2.5rem] font-semibold leading-[1.15] tracking-[-0.02em] text-navy text-balance"
            >
              Book a Free Demo Class or Ask a Question
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-[1.72] text-steel text-pretty">
              Reach out on WhatsApp, give a call, or write an email to discuss your child&apos;s class, board, and learning goals.
            </p>

            <CallingDoodle />
          </div>

          <div className="lg:col-span-8">
            <ContactCards info={info} />
          </div>
        </div>
      </div>
    </section>
  );
}