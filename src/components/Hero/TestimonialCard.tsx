import { useEffect, useState } from 'react';

interface Testimonial {
  quote: string;
  author: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Her handwritten notes and steady patience turned English from my child’s weakest subject into a favourite.',
    author: 'Parent of Class 10 ICSE Student',
  },
  {
    quote:
      'Every doubt is cleared without rushing, and the weekly tests kept board exam preparation calm and structured.',
    author: 'Class 12 CBSE Student',
  },
  {
    quote:
      'Teaching adapts to how each student actually thinks rather than forcing everyone through the same routine.',
    author: 'Parent of Class 8 CBSE Student',
  },
];

const ROTATE_MS = 7000;

interface TestimonialCardProps {
  className?: string;
}

export default function TestimonialCard({ className = '' }: TestimonialCardProps) {
  const [index, setIndex] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);
  const total = TESTIMONIALS.length;

  // Auto-advance; pauses on hover/focus and for reduced-motion users.
  // `index` is a dependency so clicking a dot restarts the timer.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [paused, total, index]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`relative w-full -rotate-[1.2deg] rounded-sm border-[1.5px] border-navy bg-paper-card px-6 pt-8 pb-4 shadow-[5px_5px_0_var(--color-blush-deep)] ${className}`}
    >
      {/* strip of tape */}
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-[5.5rem] -translate-x-1/2 -rotate-3 bg-highlight/80 [clip-path:polygon(0_0,100%_0,98%_25%,100%_50%,98%_75%,100%_100%,0_100%,2%_75%,0_50%,2%_25%)]"
      />

      {/* All quotes share one grid cell, so the card height never jumps */}
      <div className="grid">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.author}
            aria-hidden={i !== index}
            className={`col-start-1 row-start-1 transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <blockquote className="font-display text-lg sm:text-xl leading-relaxed text-navy italic text-pretty">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-3.5 text-base font-semibold text-navy">
              &mdash; {t.author}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-dashed border-navy/30 pt-3">
        <span className="text-xs font-semibold tracking-[0.14em] text-steel/80" aria-hidden="true">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.author}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1} of ${total}`}
              aria-current={i === index}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                i === index ? 'w-5 bg-terracotta' : 'w-1.5 bg-navy/25 hover:bg-navy/45'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}