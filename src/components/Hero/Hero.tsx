import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Calendar, Check, X } from 'lucide-react';
import heroIllustration from '../../assets/rashmi-hero.png';
import { WHATSAPP_DISPLAY, WHATSAPP_LINK, WhatsAppIcon } from './WhatsAppContact';
import TestimonialCard from './TestimonialCard';
import DemoFab from '../DemoFab';

/* ------------------------------------------------------------------ *
- LIGHTING MODEL
-  - One big, soft, warm light sits BEHIND her whole figure, centred at
-    chest/laptop height (not her head), and wide enough to wrap the
-    desk too. That's the coral glow.
-  - The room's fill light is cool lavender, so shadows are tinted
-    indigo, never grey or warm.
-  - The light is behind and above, so shadows fall toward the viewer:
-    one wide soft pool under (and slightly in front of) the furniture,
-    plus a soft contact pool touching every foot.
-  - Contact pools are squashed circles (the floor seen from a slight
-    angle). They are NOT tilted; only the big pools follow the desk's
-    axis, which rises to the right (-8deg).
 *
- Every number is a % of the 16:9 "stage" the picture sits in, so glow
- and shadows stay glued to the picture at every screen size. If
- something is a few px off, nudge the matching number here.
- ------------------------------------------------------------------ */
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

/* Phone framing: the part of the 16:9 stage that is shown, in % of the
- stage. It is a layout crop only (nothing is clipped), so the glow and
- shadows fade out naturally past its edges. Tighter w = bigger figure. */
const MOBILE_CROP = { x: 30.5, y: 10, w: 49, h: 95 };

const CHAT_MESSAGE = "Hi, I'd like to book a free demo class.";

const coralTint = (pct: number) =>
  `color-mix(in srgb, var(--color-coral) ${pct}%, transparent)`;

const shadowTint = (pct: number) =>
  `color-mix(in srgb, var(--color-indigo-shadow) ${pct}%, transparent)`;

interface HeroArtProps {
  className?: string;
  style?: CSSProperties;
}

function HeroArt({ className = '', style }: HeroArtProps) {
  return (
    <div
      className={`isolate aspect-video pointer-events-none select-none ${className}`}
      style={style}
    >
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

/** The stage, framed for phones & tablet portrait. */
function MobileArt() {
  const { x, y, w, h } = MOBILE_CROP;
  return (
    <div
      className="relative w-full max-w-[27rem] sm:max-w-[33rem] md:max-w-[37rem]"
      style={{ aspectRatio: `${w * 16} / ${h * 9}` }}
    >
      <HeroArt
        className="absolute"
        style={{
          width: `${10000 / w}%`,
          left: `${-(x * 100) / w}%`,
          top: `${-(y * 100) / h}%`,
        }}
      />
    </div>
  );
}

interface HeroProps {
  onBookDemo?: () => void;
}

export default function Hero({ onBookDemo }: HeroProps) {
  const [showWhatsApp, setShowWhatsApp] = useState<boolean>(false);
  const [fabVisible, setFabVisible] = useState<boolean>(false);
  const mobileCtaRef = useRef<HTMLDivElement>(null);

  const chatHref = `${WHATSAPP_LINK}?text=${encodeURIComponent(CHAT_MESSAGE)}`;

  // Show the floating DemoFab on mobile only after the hero CTA scrolls out of view
  useEffect(() => {
    const el = mobileCtaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setFabVisible(!entry.isIntersecting),
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleDesktopDemoClick = () => {
    setShowWhatsApp(true);
    onBookDemo?.();
  };

  const DemoButton = () => (
    <div className="flex flex-col items-center lg:items-start gap-2.5 xl:gap-3">
      <div className="min-h-14 flex items-center">
        {!showWhatsApp ? (
          <button
            type="button"
            onClick={handleDesktopDemoClick}
            className="inline-flex h-14 items-center gap-2.5 px-7 rounded-xl bg-terracotta hover:bg-terracotta-dark hover:-translate-y-0.5 active:translate-y-0 text-white font-semibold text-base sm:text-lg shadow-[0_14px_28px_-10px_color-mix(in_srgb,var(--color-terracotta)_55%,transparent)] transition-all duration-200 cursor-pointer"
          >
            <Calendar size={20} />
            Book a free demo class
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <a
              href={chatHref}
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
    <>
      <section className="relative isolate w-full overflow-hidden lg:min-h-dvh">

        {/* Background glows (the coral one lives inside HeroArt, glued to her) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-64 -top-48 h-[42rem] w-[42rem] rounded-full bg-periwinkle/55 blur-[135px]" />
          <div className="absolute bottom-[-10rem] left-[10%] h-[34rem] w-[34rem] rounded-full bg-lavender/45 blur-[135px]" />
          <div className="hidden lg:block absolute right-[-8rem] bottom-[-8rem] h-[36rem] w-[36rem] rounded-full bg-periwinkle/45 blur-[135px]" />
        </div>

        {/* ================= MOBILE & TABLET PORTRAIT ================= */}
        <div className="lg:hidden">
          <div className="relative flex flex-col items-center gap-7 sm:gap-9 md:gap-10 px-6 pt-24 pb-10 sm:px-12 sm:pt-28 sm:pb-14 md:pt-32 md:pb-16">
            <div className="relative z-10 mx-auto max-w-[34rem] md:max-w-[38rem] text-center">
              <p className="text-[0.95rem] md:text-base font-semibold tracking-wide text-terracotta-dark">
                ICSE &amp; CBSE · Classes 5–12
              </p>

              <h1 className="mt-2.5 font-display text-[2rem] sm:text-4xl md:text-[2.65rem] font-semibold leading-[1.15] tracking-[-0.02em] text-navy text-balance">
                English Tuition Built for Clarity &amp; Confidence
              </h1>

              <p className="mt-4 text-[1.0625rem] sm:text-lg leading-[1.7] text-steel text-pretty">
                Inspiring lifelong learning through clear explanations, patient doubt-clearing, and structured weekly practice.
              </p>

              {/* Sleek pill CTA tailored for mobile & tablet portrait */}
              <div ref={mobileCtaRef} className="mt-6 sm:mt-7 flex flex-col items-center gap-2">
                {!showWhatsApp ? (
                  <button
                    type="button"
                    onClick={() => setShowWhatsApp(true)}
                    className="inline-flex h-12 sm:h-[3.25rem] items-center justify-center gap-2 rounded-full bg-terracotta hover:bg-terracotta-dark active:scale-[0.98] px-6 sm:px-7 text-[0.95rem] sm:text-base font-semibold text-white shadow-[0_12px_24px_-10px_color-mix(in_srgb,var(--color-terracotta)_60%,transparent)] transition-all duration-200 cursor-pointer"
                  >
                    <Calendar size={17} strokeWidth={2.1} aria-hidden="true" />
                    <span>Book a free demo class</span>
                  </button>
                ) : (
                  <div className="inline-flex h-12 sm:h-[3.25rem] items-center gap-1.5 rounded-full bg-navy p-1.5 pr-2 text-cream shadow-[0_14px_28px_-10px_rgba(30,43,69,0.5)]">
                    <a
                      href={chatHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 pl-0.5 pr-2 text-[0.95rem] sm:text-base font-semibold tracking-wide"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                        <WhatsAppIcon size={18} />
                      </span>
                      <span>{WHATSAPP_DISPLAY}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setShowWhatsApp(false)}
                      aria-label="Back to demo button"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-cream/80 hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <X size={15} />
                    </button>
                  </div>
                )}

                <p className="inline-flex items-center gap-1.5 text-xs sm:text-[0.8125rem] font-medium text-steel/80">
                  <Check size={13} strokeWidth={2.5} aria-hidden="true" className="shrink-0 text-terracotta" />
                  <span>
                    {showWhatsApp
                      ? 'Tap the number to message on WhatsApp'
                      : '1-on-1 session · No commitment'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col items-center">
              <MobileArt />
            </div>
          </div>
        </div>

        {/* ================= TABLET LANDSCAPE & DESKTOP ================= */}
        <div className="hidden lg:flex relative min-h-dvh items-center px-6 sm:px-12 lg:pl-16 xl:pl-24 lg:pr-12 pt-28 pb-10 xl:pt-32 2xl:pt-36 2xl:pb-12">

          <HeroArt className="absolute top-[50%] -translate-y-1/2 lg:right-[-11vw] xl:right-[-11vw] 2xl:right-[-8vw] lg:h-[44vw] xl:h-[min(72dvh,42rem)] 2xl:h-[80dvh]" />

          <div className="w-full grid grid-cols-12 items-center gap-8 xl:gap-10">
            <div className="col-span-7 ml-0 xl:ml-[2vw] 2xl:ml-[4vw] mt-2 text-left z-10 flex flex-col items-start">

              <p className="text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta">
                ICSE &amp; CBSE · Classes 5–12
              </p>

              <h1 className="mt-2.5 xl:mt-3 font-display text-4xl xl:text-[2.85rem] 2xl:text-[3.35rem] font-semibold leading-[1.13] tracking-[-0.02em] text-navy max-w-[33rem] xl:max-w-[35rem] 2xl:max-w-[36rem] text-balance">
                English Tuition Built for Clarity &amp; Confidence
              </h1>

              <p className="mt-4 xl:mt-5 text-base xl:text-lg 2xl:text-xl leading-[1.68] text-steel max-w-[32rem] xl:max-w-[34rem] text-pretty">
                Inspiring lifelong learning through clear explanations, patient doubt-clearing, and structured weekly practice.
              </p>

              <div className="mt-6 xl:mt-8">
                <DemoButton />
              </div>

              <div className="w-full max-w-[32rem] xl:max-w-[34rem] mt-8 xl:mt-10 2xl:mt-14">
                <TestimonialCard />
              </div>

            </div>
          </div>
        </div>

      </section>

      {/* Phones & tablet portrait: appears once the user scrolls past the hero CTA */}
      <DemoFab
        className={`lg:hidden transition-all duration-300 ${
          fabVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      />
    </>
  );
}