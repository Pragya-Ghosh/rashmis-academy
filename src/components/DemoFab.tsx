import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, X } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_LINK, WhatsAppIcon } from './Hero/WhatsAppContact';

// Pre-filled so the chat opens ready to send
const CHAT_MESSAGE = "Hi, I'd like to book a free demo class.";

interface DemoFabProps {
  onOpen?: () => void;
  className?: string;
}

/**
 * Sticky "book a free demo class" circle for phones.
 * Tap it: the circle flips and stretches into a WhatsApp pill showing the
 * number. Tapping the pill opens the WhatsApp app (wa.me) on that chat.
 *
 * Rendered in a portal on <body> so no section's stacking context can ever
 * cover it while the page scrolls.
 */
export default function DemoFab({ className = '' }: DemoFabProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [hint, setHint] = useState<boolean>(false);
  const [pulse, setPulse] = useState<boolean>(true);
  const rootRef = useRef<HTMLDivElement>(null);

  // Gentle one-time nudge: label bubble from 1.5s to 7.5s, pulse ring for 10s
  useEffect(() => {
    const showHint = window.setTimeout(() => setHint(true), 1500);
    const hideHint = window.setTimeout(() => setHint(false), 7500);
    const stopPulse = window.setTimeout(() => setPulse(false), 10000);
    return () => {
      window.clearTimeout(showHint);
      window.clearTimeout(hideHint);
      window.clearTimeout(stopPulse);
    };
  }, []);

  // Tap outside or press Escape to flip back
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleOpen = () => {
    setHint(false);
    setOpen(true);
  };

  const chatHref = `${WHATSAPP_LINK}?text=${encodeURIComponent(CHAT_MESSAGE)}`;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={rootRef}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 ${className}`}
    >
      {/* label bubble, shown briefly on first load */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-full right-0 mb-3.5 whitespace-nowrap rounded-sm border-2 border-navy bg-paper-card px-4 py-2.5 text-[0.9375rem] font-semibold text-navy shadow-[3px_3px_0_var(--color-blush-deep)] transition-all duration-300 ${
          hint && !open ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
        }`}
      >
        Book a free demo class
        <span className="absolute -bottom-[7px] right-6 h-3 w-3 rotate-45 border-b-2 border-r-2 border-navy bg-paper-card" />
      </div>

      {/* soft pulse ring behind the circle */}
      {pulse && !open && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-16 w-16 rounded-full bg-terracotta/35 animate-ping [animation-duration:2.4s] motion-reduce:hidden"
        />
      )}

      <div className="[perspective:900px]">
        <div
          className={`relative h-16 [transform-style:preserve-3d] transition-[width,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            open
              ? 'w-[min(19rem,calc(100vw-2.5rem))] [transform:rotateY(180deg)]'
              : 'w-16 [transform:rotateY(0deg)]'
          }`}
        >
          {/* FRONT: the circle */}
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Book a free demo class"
            aria-expanded={open}
            tabIndex={open ? -1 : 0}
            className={`absolute inset-0 flex items-center justify-center rounded-full border-2 border-navy bg-terracotta text-white shadow-[3px_3px_0_var(--color-navy)] [backface-visibility:hidden] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--color-navy)] transition-[transform,box-shadow] ${
              open ? 'pointer-events-none' : 'cursor-pointer'
            }`}
          >
            <Calendar size={26} strokeWidth={2} aria-hidden="true" />
          </button>

          {/* BACK: the WhatsApp pill */}
          <div
            aria-hidden={!open}
            className={`absolute inset-0 flex items-center gap-1.5 rounded-full border-2 border-navy bg-navy px-2 text-cream shadow-[3px_3px_0_var(--color-terracotta)] [backface-visibility:hidden] [transform:rotateY(180deg)] ${
              open ? '' : 'pointer-events-none'
            }`}
          >
            <a
              href={chatHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              aria-label={`Chat on WhatsApp at ${WHATSAPP_DISPLAY}`}
              onClick={() => window.setTimeout(() => setOpen(false), 400)}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-full py-2 pl-0.5 pr-2"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon size={26} />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-cream/70">
                  Chat on WhatsApp
                </span>
                <span className="truncate text-[1.0625rem] font-semibold tracking-wide">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              tabIndex={open ? 0 : -1}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}