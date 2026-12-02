import { useState } from 'react';
import { UserRound } from 'lucide-react';
import rashmiPhoto from '../../assets/rashmi-hero.png';

interface TeacherPortraitProps {
  src?: string;
  alt?: string;
}

export default function TeacherPortrait({
  src = rashmiPhoto,
  alt = "Rashmi, English educator at Rashmi's Academy",
}: TeacherPortraitProps) {
  const [imgError, setImgError] = useState<boolean>(false);

  return (
    <div className="relative mx-auto w-full max-w-[34rem] md:max-w-[40rem] lg:max-w-none lg:h-full">
      {/* Soft warm backlight echoing the hero illustration's coral glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 sm:-inset-6 -z-10 rounded-[2.25rem] opacity-80 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--color-coral) 34%, transparent), color-mix(in srgb, var(--color-lavender) 28%, transparent) 65%, transparent)',
        }}
      />

      <figure className="relative flex flex-col rounded-[1.5rem] lg:rounded-[1.75rem] border border-white/80 bg-white/65 p-2.5 sm:p-3.5 lg:p-4 backdrop-blur-xl shadow-[0_24px_48px_-20px_rgba(30,43,69,0.22)] lg:absolute lg:inset-0">
        <div className="relative aspect-[4/3.5] sm:aspect-[16/11] md:aspect-[16/10] w-full overflow-hidden rounded-[1.1rem] lg:rounded-[1.25rem] bg-gradient-to-br from-sky-mist via-ice to-cream lg:aspect-auto lg:min-h-0 lg:flex-1">
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              onError={() => setImgError(true)}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-steel/70">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/[0.07] text-navy/60">
                <UserRound size={30} strokeWidth={1.75} />
              </span>
              <p className="text-sm font-medium">
                Add portrait at <code className="text-navy">src/assets/rashmi-about.jpg</code>
              </p>
            </div>
          )}
        </div>

        <figcaption className="mt-3 sm:mt-3.5 lg:mt-4 flex shrink-0 items-center justify-between gap-3 px-1.5 pb-0.5 lg:pb-1">
          <div>
            <p className="font-display text-lg sm:text-xl lg:text-2xl font-semibold leading-snug tracking-[-0.01em] text-navy">
              Rashmi Neogi
            </p>
            <p className="mt-0.5 text-sm sm:text-[0.95rem] lg:text-[1.0625rem] font-medium text-steel/90">
              Founder &amp; English Educator
            </p>
          </div>

          <span className="h-2.5 w-2.5 lg:h-3 lg:w-3 shrink-0 rounded-full bg-terracotta/80" aria-hidden="true" />
        </figcaption>
      </figure>
    </div>
  );
}