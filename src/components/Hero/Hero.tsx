import { useState } from 'react';
import { Calendar, Check, X } from 'lucide-react';
import heroIllustration from '../../assets/rashmi-hero.png';
import { WHATSAPP_DISPLAY, WHATSAPP_LINK, WhatsAppIcon } from './WhatsAppContact';
import TestimonialCard from './TestimonialCard';

/* ------------------------------------------------------------------ *
 * LIGHTING MODEL
 *  - One big, soft, warm light sits BEHIND her whole figure, centred at
 *    chest/laptop height (not her head), and wide enough to wrap the
 *    desk too. That's the coral glow.
 *  - The room's fill light is cool lavender, so shadows are tinted
 *    indigo, never grey or warm.
 *  - The light is behind and above, so shadows fall toward the viewer:
 *    one wide soft pool under (and slightly in front of) the furniture,
 *    plus a soft contact pool touching every foot.
 *  - Contact pools are squashed circles (the floor seen from a slight
 *    angle). They are NOT tilted; only the big pools follow the desk's
 *    axis, which rises to the right (-8deg).
 *
 * Every number is a % of the 16:9 "stage" the picture sits in, so glow
 * and shadows stay glued to the picture at every screen size. If
 * something is a few px off, nudge the matching number here.
 * ------------------------------------------------------------------ */
const GLOW = { x: 49, y: 48, size: 52 };

// big pools under the whole desk + chair
const UMBRA = { x: 54.4, y: 92.0, w: 45.6, h: 17.4, tilt: -8 };
const PENUMBRA = { x: 55.1, y: 93.1, w: 65, h: 26.6, tilt: -8 };

const DRIFT = 0.03; // tiny fan away from the light; keeps pools touching feet

// x/y = where the foot meets the floor; w/h = size of its contact pool
const CONTACT_SHADOWS: { x: number; y: number; w: number; h: number }[] = [
  { x: 35.4, y: 91.3, w: 5.4, h: 2.8 }, // desk, left leg
  { x: 44.8, y: 97.1, w: 5.4, h: 2.8 }, // desk, front-left leg
  { x: 51.9, y: 92.9, w: 6.6, h: 3.1 }, // left shoe
  { x: 56.9, y: 91.9, w: 6.6, h: 3.1 }, // right shoe
  { x: 62.4, y: 84.8, w: 5.2, h: 2.8 }, // desk, back-right leg
  { x: 73.9, y: 89.6, w: 5.4, h: 2.8 }, // desk, front-right leg
  { x: 39.2, y: 85.4, w: 4.4, h: 2.2 }, // chair, left foot
  { x: 48.1, y: 85.1, w: 4.4, h: 2.2 }, // chair, right foot
];

const coralTint = (pct: number) =>
  `color-mix(in srgb, var(--color-coral) ${pct}%, transparent)`;

const shadowTint = (pct: number) =>
  `color-mix(in srgb, var(--color-indigo-shadow) ${pct}%, transparent)`;

interface HeroArtProps {
  className?: string;
}

function HeroArt({ className = '' }: HeroArtProps) {
  return (
    <div className={`isolate aspect-video pointer-events-none select-none ${className}`}>
      <div aria-hidden="true" className="absolute inset-0">
        {/* warm light behind her whole figure: wide plateau, soft edge */}
        <div
          className="absolute aspect-square"
          style={{
            left: `${GLOW.x}%`,
            top: `${GLOW.y}%`,
            width: `${GLOW.size}%`,
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(closest-side, ${coralTint(60)}, ${coralTint(46)} 35%, ${coralTint(24)} 65%, ${coralTint(7)} 88%, transparent)`,
          }}
        />

        {/* wide, faint penumbra */}
        <div
          className="absolute"
          style={{
            left: `${PENUMBRA.x}%`,
            top: `${PENUMBRA.y}%`,
            width: `${PENUMBRA.w}%`,
            height: `${PENUMBRA.h}%`,
            transform: `translate(-50%, -50%) rotate(${PENUMBRA.tilt}deg)`,
            background: `radial-gradient(closest-side, ${shadowTint(10)}, ${shadowTint(4)} 60%, transparent)`,
          }}
        />

        {/* darker pool right under the furniture */}
        <div
          className="absolute"
          style={{
            left: `${UMBRA.x}%`,
            top: `${UMBRA.y}%`,
            width: `${UMBRA.w}%`,
            height: `${UMBRA.h}%`,
            transform: `translate(-50%, -50%) rotate(${UMBRA.tilt}deg)`,
            background: `radial-gradient(closest-side, ${shadowTint(28)}, ${shadowTint(11)} 60%, transparent)`,
          }}
        />

        {/* soft contact pool touching each foot */}
        {CONTACT_SHADOWS.map((s) => (
          <div
            key={`${s.x}-${s.y}`}
            className="absolute"
            style={{
              left: `${s.x + (s.x - GLOW.x) * DRIFT}%`,
              top: `${s.y}%`,
              width: `${s.w}%`,
              height: `${s.h}%`,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(closest-side, ${shadowTint(56)}, ${shadowTint(24)} 52%, transparent)`,
            }}
          />
        ))}
      </div>

      <img
        src={heroIllustration}
        alt="Rashmi working at her desk with books and laptop"
        className="relative z-10 h-full w-full object-contain"
      />
    </div>
  );
}

interface HeroProps {
  onBookDemo?: () => void;
}

export default function Hero({ onBookDemo }: HeroProps) {
  const [showWhatsApp, setShowWhatsApp] = useState<boolean>(false);

  const handleDemoClick = () => {
    setShowWhatsApp(true);
    onBookDemo?.();
  };

  const DemoButton = () => (
    <div className="flex flex-col items-center lg:items-start gap-3">
      <div className="min-h-14 flex items-center">
        {!showWhatsApp ? (
          <button
            type="button"
            onClick={handleDemoClick}
            className="inline-flex h-14 items-center gap-2.5 px-7 rounded-xl bg-terracotta hover:bg-terracotta-dark hover:-translate-y-0.5 active:translate-y-0 text-white font-semibold text-base sm:text-lg shadow-[0_14px_28px_-10px_color-mix(in_srgb,var(--color-terracotta)_55%,transparent)] transition-all duration-200 cursor-pointer"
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
              className="inline-flex h-14 items-center gap-3 pl-3 pr-7 rounded-xl bg-navy hover:bg-navy-light text-cream font-semibold text-base sm:text-lg tracking-wide shadow-[0_14px_28px_-10px_color-mix(in_srgb,var(--color-navy)_45%,transparent)] transition-all duration-200"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon size={20} />
              </span>
              <span>{WHATSAPP_DISPLAY}</span>
            </a>

            <button
              type="button"
              onClick={() => setShowWhatsApp(false)}
              aria-label="Back to the demo class button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white/60 text-navy/70 hover:text-terracotta transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        )}
      </div>

      <p className="inline-flex items-center gap-1.5 text-sm font-medium text-steel/80">
        <Check size={15} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-terracotta" />
        <span>
          {showWhatsApp
            ? 'Message directly on WhatsApp to pick a convenient slot'
            : '1-on-1 session · No commitment required'}
        </span>
      </p>
    </div>
  );

  return (
    <section className="relative isolate w-full min-h-dvh overflow-hidden">

      {/* Background glows (the coral one lives inside HeroArt, glued to her) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-64 -top-48 h-[42rem] w-[42rem] rounded-full bg-periwinkle/55 blur-[135px]" />
        <div className="absolute bottom-[-10rem] left-[10%] h-[34rem] w-[34rem] rounded-full bg-lavender/45 blur-[135px]" />
        <div className="hidden lg:block absolute right-[-8rem] bottom-[-8rem] h-[36rem] w-[36rem] rounded-full bg-periwinkle/45 blur-[135px]" />
      </div>

      {/* ================= MOBILE LAYOUT ================= */}
      <div className="lg:hidden flex flex-col items-center text-center w-full px-6 pt-24 sm:pt-28 pb-12">

        {/* oversized stage so she fills the width; the translate re-centres her within it */}
        <HeroArt className="relative w-[min(170vw,1100px)] -translate-x-[5%] -mt-[min(16vw,105px)]" />

        <div className="relative z-10 w-full mt-4 text-center">
          <p className="text-base sm:text-lg font-semibold tracking-wide text-terracotta">
            ICSE &amp; CBSE · Classes 5–12
          </p>

          <h1 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-[-0.02em] text-navy text-balance">
            English Tuition Built for Clarity &amp; Confidence
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-[1.68] text-steel max-w-[34rem] mx-auto text-pretty">
            Inspiring lifelong learning through clear explanations, patient doubt-clearing, and structured weekly practice.
          </p>
        </div>

        <div className="relative z-10 mt-7 flex justify-center w-full">
          <DemoButton />
        </div>

        <div className="relative z-10 w-full max-w-[34rem] mt-14 mx-auto">
          <TestimonialCard />
        </div>
      </div>

      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="hidden lg:flex relative min-h-dvh items-center px-6 sm:px-12 lg:pl-24 lg:pr-12 pt-20 pb-8">

        <HeroArt className="absolute top-[48%] -translate-y-1/2 lg:right-[-7vw] xl:right-[-10vw] 2xl:right-[-8vw] lg:h-[43vw] xl:h-[76dvh] 2xl:h-[80dvh]" />

        <div className="w-full grid grid-cols-12 items-center gap-10">
          <div className="col-span-7 ml-[2vw] xl:ml-[4vw] mt-6 text-left z-10 flex flex-col items-start">

            <p className="text-lg xl:text-xl font-semibold tracking-wide text-terracotta">
              ICSE &amp; CBSE · Classes 5–12
            </p>

            <h1 className="mt-3 font-display text-4xl xl:text-5xl 2xl:text-[3.35rem] font-semibold leading-[1.13] tracking-[-0.02em] text-navy max-w-[36rem] text-balance">
              English Tuition Built for Clarity &amp; Confidence
            </h1>

            <p className="mt-5 text-lg xl:text-xl leading-[1.68] text-steel max-w-[34rem] text-pretty">
              Inspiring lifelong learning through clear explanations, patient doubt-clearing, and structured weekly practice.
            </p>

            <div className="mt-8">
              <DemoButton />
            </div>

            <div className="w-full max-w-[34rem] mt-14">
              <TestimonialCard />
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}