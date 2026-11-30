import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';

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
      className={`relative w-full rounded-2xl border border-white/70 bg-white/55 backdrop-blur-md shadow-[0_10px_30px_-16px_rgba(30,43,69,0.3)] px-6 pt-7 pb-5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#C85A32] text-white shadow-md shadow-[#C85A32]/30"
      >
        <Quote size={16} fill="currentColor" />
      </span>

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
            <blockquote className="text-lg sm:text-xl leading-relaxed text-[#2F3E56] italic text-pretty">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-3.5 text-base font-semibold text-[#1E2B45]">
              &mdash; {t.author}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.author}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial ${i + 1} of ${total}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              i === index ? 'w-7 bg-[#C85A32]' : 'w-2.5 bg-[#1E2B45]/25 hover:bg-[#1E2B45]/45'
            }`}
          />
        ))}
      </div>
    </div>
  );
}