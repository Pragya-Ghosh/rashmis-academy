import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { Calendar, Check, X } from 'lucide-react';
import heroIllustration from '../../assets/rashmi-hero.png';
import { WHATSAPP_DISPLAY, WHATSAPP_LINK, WhatsAppIcon } from './WhatsAppContact';
import TestimonialCard from './TestimonialCard';
import DemoFab from '../DemoFab';

/* ------------------------------------------------------------------ *
- HERO ART: red pen on paper
 *
- Everything around her is drawn flat on one 16:9 "stage" (a 1600 x 900
- SVG), so the floor shadows and handwritten notes stay glued to the
- picture at every screen size. The picture itself is the 3D character
- and is never touched.
 *
- Nudge a number here if something is a few px off. All movement
- (entrance, idle, scroll parallax) lives in index.css under
- "HERO ART MOTION".
- ------------------------------------------------------------------ */

// broad floor pools under the whole desk + chair (1600 x 900 stage units)
const UMBRA = { cx: 870, cy: 828, rx: 365, ry: 78, tilt: -8 };
const PENUMBRA = { cx: 882, cy: 838, rx: 520, ry: 120, tilt: -8 };

// soft contact shadow pool right where each visible foot or desk leg meets the floor
const CONTACT_SHADOWS: { label: string; cx: number; cy: number; rx: number; ry: number }[] = [
  { label: 'desk-left',        cx: 566,  cy: 822, rx: 43, ry: 13 }, // desk, left leg
  { label: 'desk-front-left',  cx: 717,  cy: 874, rx: 43, ry: 13 }, // desk, front-left leg
  { label: 'shoe-left',        cx: 830,  cy: 836, rx: 53, ry: 14 }, // left shoe
  { label: 'shoe-right',       cx: 910,  cy: 827, rx: 53, ry: 14 }, // right shoe
  { label: 'desk-back-right',  cx: 998,  cy: 763, rx: 42, ry: 13 }, // desk, back-right leg
  { label: 'desk-front-right', cx: 1182, cy: 806, rx: 43, ry: 13 }, // desk, front-right leg
];

// "Meet Rashmi!" note: text position in % of the stage, arrow in stage units
const NOTE = { x: 57.6, y: 5.2 };
const NOTE_ARROW = 'M 922 116 C 902 120, 884 134, 876 158 M 868 142 L 876 160 L 892 148';

// circled "A+": box position and width in % of the stage
const GRADE = { x: 30.8, y: 31.5, w: 7.6 };

/* Phone framing: the part of the 16:9 stage that is shown, in % of the
- stage. It is a layout crop only (nothing is clipped). Tighter w = bigger figure. */
const MOBILE_CROP = { x: 30.5, y: 10, w: 49, h: 95 };

const CHAT_MESSAGE = "Hi, I'd like to book a free demo class.";

const EYEBROW =
  'inline-block rounded-sm border-[1.5px] border-terracotta px-3 py-1.5 text-xs sm:text-[0.8rem] xl:text-sm font-semibold uppercase tracking-[0.16em] text-terracotta';

interface HeroArtProps {
  className?: string;
  style?: CSSProperties;
}

function HeroArt({ className = '', style }: HeroArtProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean>(false);
  // unique ids: the desktop and phone copies both render this component
  const uid = useId().replace(/:/g, '');

  // Play the entrance once the art scrolls into view. While it is on screen
  // we feed the CSS two things: --p (0..1, how far the art has travelled
  // across the screen) and --mx / --my (pointer, -1..1) for the parallax.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let frame = 0;
    let pFrame = 0;
    let mx = 0;
    let my = 0;

    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - top) / (vh + height)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const applyPointer = () => {
      pFrame = 0;
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
    };
    const onPointer = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!pFrame) pFrame = requestAnimationFrame(applyPointer);
    };

    const listen = (on: boolean) => {
      const fn = on ? window.addEventListener : window.removeEventListener;
      fn.call(window, 'scroll', onScroll, { passive: true } as AddEventListenerOptions);
      fn.call(window, 'resize', onScroll, { passive: true } as AddEventListenerOptions);
      if (finePointer) fn.call(window, 'pointermove', onPointer as EventListener, { passive: true } as AddEventListenerOptions);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          update();
          listen(true);
        } else {
          listen(false);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      listen(false);
      if (frame) cancelAnimationFrame(frame);
      if (pFrame) cancelAnimationFrame(pFrame);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-in={seen}
      className={`hero-art isolate aspect-video pointer-events-none select-none ${className}`}
      style={style}
    >
      {/* behind her: floor shadows */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 900"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id={`${uid}-penumbra`}>
            <stop offset="0%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0.09" />
            <stop offset="60%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0.035" />
            <stop offset="100%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-umbra`}>
            <stop offset="0%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0.2" />
            <stop offset="60%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0.08" />
            <stop offset="100%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-contact`}>
            <stop offset="0%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0.42" />
            <stop offset="52%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0.17" />
            <stop offset="100%" style={{ stopColor: 'var(--color-navy)' }} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="art-ground art-t">
          <ellipse
            cx={PENUMBRA.cx}
            cy={PENUMBRA.cy}
            rx={PENUMBRA.rx}
            ry={PENUMBRA.ry}
            fill={`url(#${uid}-penumbra)`}
            transform={`rotate(${PENUMBRA.tilt} ${PENUMBRA.cx} ${PENUMBRA.cy})`}
          />
          <ellipse
            cx={UMBRA.cx}
            cy={UMBRA.cy}
            rx={UMBRA.rx}
            ry={UMBRA.ry}
            fill={`url(#${uid}-umbra)`}
            transform={`rotate(${UMBRA.tilt} ${UMBRA.cx} ${UMBRA.cy})`}
          />
          {CONTACT_SHADOWS.map((s) => (
            <ellipse
              key={s.label}
              cx={s.cx}
              cy={s.cy}
              rx={s.rx}
              ry={s.ry}
              fill={`url(#${uid}-contact)`}
            />
          ))}
        </g>
      </svg>

      <img
        src={heroIllustration}
        alt="Rashmi working at her desk with books and laptop"
        className="art-figure-img absolute inset-0 z-10 h-full w-full object-contain"
      />

      {/* in front of her: handwritten notes */}
      <div className="art-note absolute inset-0 z-20">
        <span
          className="art-note-text absolute block font-hand font-semibold text-pen"
          style={{ left: `${NOTE.x}%`, top: `${NOTE.y}%` }}
        >
          Meet Rashmi!
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 900"
          fill="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <path
            className="art-arrow stroke-pen"
            d={NOTE_ARROW}
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
        </svg>
      </div>

      <div className="art-grade absolute inset-0 z-20">
        <span
          className="art-grade-text absolute grid place-items-center font-hand font-semibold text-pen"
          style={{ left: `${GRADE.x}%`, top: `${GRADE.y}%`, width: `${GRADE.w}%`, aspectRatio: '1.25' }}
        >
          A+
          <svg
            aria-hidden="true"
            viewBox="0 0 100 80"
            fill="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <path
              className="art-grade-ring stroke-pen"
              d="M 14 52 C 6 22, 30 8, 56 8 C 82 8, 96 26, 90 48 C 84 68, 58 74, 36 70 C 16 66, 6 54, 10 38 C 12 28, 24 18, 40 14"
              strokeWidth="2.6"
              strokeLinecap="round"
              pathLength={1}
            />
          </svg>
        </span>
      </div>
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

export default function Hero(_props: HeroProps) {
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

  const DemoButton = () => (
    <div className="flex flex-col items-center lg:items-start gap-2.5 xl:gap-3">
      <div className="min-h-14 flex items-center">
        {!showWhatsApp ? (
          <button
            type="button"
            onClick={() => setShowWhatsApp(true)}
            className="stamp inline-flex h-14 items-center gap-2.5 bg-terracotta px-7 text-base sm:text-lg font-semibold text-white cursor-pointer"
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
              className="stamp inline-flex h-14 items-center gap-3 bg-navy pl-3 pr-7 text-base sm:text-lg font-semibold tracking-wide text-cream [--stamp-shadow:var(--color-terracotta)]"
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
              className="flex h-11 w-11 items-center justify-center rounded-sm border-2 border-navy/30 bg-paper-card text-navy/70 transition-colors hover:border-navy hover:text-terracotta cursor-pointer"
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
      <section className="ruled relative isolate w-full overflow-hidden border-b-2 border-navy bg-paper lg:min-h-dvh">

        {/* margin line, like an exercise book */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 sm:left-5 lg:left-8 xl:left-12 w-0.5 bg-pen/35"
        />

        {/* ================= MOBILE & TABLET PORTRAIT ================= */}
        <div className="lg:hidden">
          <div className="relative flex flex-col items-center gap-7 sm:gap-9 md:gap-10 px-6 pt-24 pb-10 sm:px-12 sm:pt-28 sm:pb-14 md:pt-[7.5rem] md:pb-16">
            <div className="relative z-10 mx-auto max-w-[34rem] md:max-w-[38rem] text-center">
              <p className={EYEBROW}>ICSE &amp; CBSE · Classes 5–12</p>

              <h1 className="mt-4 font-display text-[2rem] sm:text-4xl md:text-[2.65rem] font-semibold leading-[1.3] tracking-[-0.02em] text-navy text-balance">
                <span className="block">
                  <mark className="hl">English Tuition</mark> Built for
                </span>
                <span className="mt-2 sm:mt-2 block">
                  Clarity &amp; Confidence
                </span>
              </h1>

              <p className="mt-4 text-[1.0625rem] sm:text-lg leading-[1.7] text-steel text-pretty">
                Inspiring lifelong learning through clear explanations, patient doubt-clearing, and structured weekly practice.
              </p>

              {/* CTA tailored for mobile & tablet portrait */}
              <div ref={mobileCtaRef} className="mt-6 sm:mt-7 flex flex-col items-center gap-2.5">
                {!showWhatsApp ? (
                  <button
                    type="button"
                    onClick={() => setShowWhatsApp(true)}
                    className="stamp inline-flex h-12 sm:h-[3.25rem] items-center justify-center gap-2 bg-terracotta px-6 sm:px-7 text-[0.95rem] sm:text-base font-semibold text-white cursor-pointer"
                  >
                    <Calendar size={17} strokeWidth={2.1} aria-hidden="true" />
                    <span>Book a free demo class</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2">
                    <a
                      href={chatHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="stamp inline-flex h-12 sm:h-[3.25rem] items-center gap-2.5 bg-navy pl-2 pr-5 text-[0.95rem] sm:text-base font-semibold tracking-wide text-cream [--stamp-shadow:var(--color-terracotta)]"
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
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border-2 border-navy/30 bg-paper-card text-navy/70 transition-colors hover:border-navy hover:text-terracotta cursor-pointer"
                    >
                      <X size={16} />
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
        <div className="hidden lg:flex relative min-h-dvh items-center px-6 sm:px-12 lg:pl-16 xl:pl-24 lg:pr-12 pt-40 pb-10 xl:pt-[11.5rem] 2xl:pt-48 2xl:pb-12">

          <HeroArt className="absolute lg:top-[53%] xl:top-[54%] -translate-y-1/2 lg:right-[-11vw] xl:right-[-11vw] 2xl:right-[-8vw] lg:h-[44vw] xl:h-[min(72dvh,42rem)] 2xl:h-[80dvh]" />

          <div className="w-full grid grid-cols-12 items-center gap-8 xl:gap-10">
            <div className="col-span-7 ml-0 xl:ml-[2vw] 2xl:ml-[4vw] text-left z-10 flex flex-col items-start">

              <p className={EYEBROW}>ICSE &amp; CBSE · Classes 5–12</p>

              <h1 className="mt-4 xl:mt-5 font-display text-4xl xl:text-[2.85rem] 2xl:text-[3.35rem] font-semibold leading-[1.3] tracking-[-0.02em] text-navy max-w-[34rem] xl:max-w-[37rem] 2xl:max-w-[40rem] text-balance">
                <span className="block">
                  <mark className="hl">English Tuition</mark> Built for
                </span>
                <span className="mt-2 xl:mt-3 block">
                  Clarity &amp; Confidence
                </span>
              </h1>

              <p className="mt-4 xl:mt-5 text-base xl:text-lg 2xl:text-xl leading-[1.68] text-steel max-w-[32rem] xl:max-w-[34rem] text-pretty">
                Inspiring lifelong learning through clear explanations, patient doubt-clearing, and structured weekly practice.
              </p>

              <div className="mt-6 xl:mt-8">
                <DemoButton />
              </div>

              <div className="w-full max-w-[32rem] xl:max-w-[34rem] mt-9 xl:mt-11 2xl:mt-14">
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