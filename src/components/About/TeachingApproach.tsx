import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { ApproachPillar } from './aboutData';

type PillarWithMedia = ApproachPillar & {
  image?: string;
  imageAlt?: string;
};

interface TeachingApproachProps {
  pillars: PillarWithMedia[];
}

function StepPreviewArtwork({ index, pillar }: { index: number; pillar: PillarWithMedia }) {
  const Icon = pillar.icon;

  if (pillar.image) {
    return (
      <img
        key={pillar.step}
        src={pillar.image}
        alt={pillar.imageAlt ?? pillar.title}
        className="h-full w-full object-cover object-center transition-opacity duration-300"
      />
    );
  }

  return (
    <div
      key={pillar.step}
      className="ruled relative flex h-full w-full flex-col justify-between bg-paper p-6 pl-10 lg:p-7 lg:pl-11"
    >
      {/* Red vertical notebook margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-6 w-0.5 bg-pen/35"
      />

      {/* Top sheet metadata */}
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block border border-navy bg-paper-card px-2.5 py-1 font-brand text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-navy">
          Stage {pillar.step}
        </span>

        <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border-[1.5px] border-navy bg-highlight text-navy">
          <Icon size={17} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>

      {/* Center stage visual tailored to each step */}
      {index === 0 && (
        <div className="my-auto py-5">
          <p className="font-hand text-2xl font-semibold text-pen -rotate-1">
            1. Start with clear rules
          </p>
          <div className="mt-3 rounded-[2px] border-[1.5px] border-navy bg-paper-card p-4 shadow-[4px_4px_0_var(--color-blush-deep)]">
            <p className="font-serif text-[0.95rem] leading-relaxed text-navy">
              &ldquo;Neither the students nor the teacher{' '}
              <span className="bg-highlight px-1 font-medium">was</span> aware of the change.&rdquo;
            </p>
            <p className="mt-2.5 border-t border-navy/15 pt-2 text-xs font-medium text-steel">
              Verb agrees with the nearest subject (<strong className="text-navy">teacher</strong>) — no guesswork.
            </p>
          </div>
        </div>
      )}

      {index === 1 && (
        <div className="my-auto py-5">
          <p className="font-hand text-2xl font-semibold text-pen -rotate-1">
            2. Practise &amp; refine together
          </p>
          <div className="mt-3 rounded-[2px] border-[1.5px] border-navy bg-paper-card p-4 shadow-[4px_4px_0_var(--color-blush-deep)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-steel/75">
              Draft → Exam-Ready
            </p>
            <p className="mt-1.5 font-serif text-sm text-steel/70 line-through decoration-pen decoration-2">
              Portia is very smart and helps Antonio in court.
            </p>
            <p className="mt-2 font-serif text-[0.95rem] leading-relaxed text-navy">
              Portia&apos;s <span className="bg-highlight px-1">presence of mind</span> turns the letter of the law into Antonio&apos;s rescue.
            </p>
          </div>
        </div>
      )}

      {index >= 2 && (
        <div className="my-auto py-5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-hand text-2xl font-semibold text-pen -rotate-1">
              3. Weekly feedback &amp; polish
            </p>
            <span className="inline-flex h-10 w-12 items-center justify-center rounded-full border-2 border-pen font-hand text-2xl font-semibold text-pen -rotate-6">
              A+
            </span>
          </div>
          <div className="mt-3 rounded-[2px] border-[1.5px] border-navy bg-paper-card p-4 shadow-[4px_4px_0_var(--color-blush-deep)]">
            <ul className="space-y-2 text-sm font-medium text-navy">
              {['Accurate grammar & tense control', 'Structured 3-part literature answers', 'Timed mock paper review'].map(
                (point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center bg-terracotta text-white">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span>{point}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Bottom margin note */}
      <p className="font-hand text-xl font-semibold text-pen">
        1-on-1 pace · Every doubt answered
      </p>
    </div>
  );
}

export default function TeachingApproach({ pillars }: TeachingApproachProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (pillars.length === 0) return null;

  const safeIndex = Math.min(activeIndex, pillars.length - 1);
  const activePillar = pillars[safeIndex];

  return (
    <div className="hidden md:block mt-14 md:mt-16 lg:mt-20">
      <div className="max-w-[38rem]">
        <p className="text-[0.95rem] md:text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta-dark lg:text-terracotta">
          Teaching Approach
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl xl:text-[2.15rem] font-semibold leading-[1.18] tracking-[-0.02em] text-navy text-balance">
          How Every Class Is Structured
        </h3>
      </div>

      <div className="mt-7 lg:mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-6 lg:gap-10 xl:gap-12 items-stretch">
        {/* Left column: clickable stacked index cards */}
        <div className="md:col-span-7 flex flex-col gap-4 lg:gap-5">
          {pillars.map((pillar, index) => {
            const { step, title, description, icon: Icon } = pillar;
            const isActive = index === safeIndex;

            return (
              <button
                key={step}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`group flex w-full items-stretch text-left rounded-[2px] border-2 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? '-translate-x-0.5 -translate-y-0.5 border-navy bg-paper-card shadow-[6px_6px_0_var(--color-navy)]'
                    : 'border-navy/75 bg-paper-card/75 shadow-[4px_4px_0_var(--color-blush-deep)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-navy hover:bg-paper-card'
                }`}
              >
                {/* Left index spine */}
                <div
                  className={`flex w-20 lg:w-24 shrink-0 flex-col items-center justify-between border-r-2 border-navy py-5 px-3 transition-colors duration-200 ${
                    isActive ? 'bg-highlight/35' : 'bg-paper'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="font-hand text-2xl lg:text-[1.75rem] font-semibold leading-none text-pen -rotate-2">
                      {step}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 6"
                      fill="none"
                      className="mt-1 h-1.5 w-8 overflow-visible"
                    >
                      <path
                        d="M 1 3 C 11 1.5, 24 4.5, 35 2.5"
                        className="stroke-pen"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <span
                    className={`mt-4 flex h-10 w-10 items-center justify-center rounded-[2px] border-[1.5px] border-navy text-navy transition-colors duration-200 ${
                      isActive ? 'bg-highlight' : 'bg-paper-card group-hover:bg-highlight/70'
                    }`}
                  >
                    <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>

                {/* Main card body */}
                <div className="flex-1 p-5 lg:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display text-lg lg:text-xl font-semibold leading-snug text-navy">
                      {title}
                    </h4>

                    <ArrowRight
                      size={18}
                      strokeWidth={2.25}
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'translate-x-0 text-pen opacity-100'
                          : '-translate-x-1 text-navy/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>

                  <p className="mt-2 text-[0.9375rem] lg:text-base leading-[1.68] text-steel text-pretty">
                    {description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right column: straight-edged preview/image card synced to active step */}
        <div className="md:col-span-5 flex">
          <figure className="flex w-full flex-col rounded-[2px] border-2 border-navy bg-paper-card p-3 sm:p-4 shadow-[6px_6px_0_var(--color-blush-deep)]">
            <div className="relative min-h-[20rem] lg:min-h-[23rem] w-full flex-1 overflow-hidden border border-navy/15 bg-paper">
              <StepPreviewArtwork index={safeIndex} pillar={activePillar} />
            </div>

            <figcaption className="mt-3.5 flex shrink-0 items-center justify-between gap-3 px-1 pb-0.5">
              <div className="min-w-0">
                <p className="font-brand text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-terracotta">
                  Step {safeIndex + 1} of {pillars.length}
                </p>
                <p className="mt-0.5 truncate font-display text-base lg:text-lg font-semibold text-navy">
                  {activePillar.title}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label="Select class stage">
                {pillars.map((p, idx) => (
                  <button
                    key={p.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${p.title}`}
                    aria-current={idx === safeIndex ? 'true' : undefined}
                    className={`h-2.5 w-2.5 cursor-pointer transition-colors ${
                      idx === safeIndex ? 'bg-terracotta' : 'bg-navy/20 hover:bg-navy/45'
                    }`}
                  />
                ))}
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}