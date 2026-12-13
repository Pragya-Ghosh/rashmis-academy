import { useState } from 'react';
import { UserRound } from 'lucide-react';
import rashmiPhoto from '../../assets/rashmi-about.jpeg';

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
      <figure className="relative flex flex-col rounded-[2px] border-2 border-navy bg-paper-card p-3 sm:p-4 shadow-[6px_6px_0_var(--color-blush-deep)] lg:absolute lg:inset-0">
        <div className="relative aspect-[4/3.5] w-full overflow-hidden border border-navy/15 bg-cream lg:aspect-auto lg:min-h-0 lg:flex-1">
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
              <span className="flex h-16 w-16 items-center justify-center rounded-[2px] border border-navy/20 bg-navy/[0.05] text-navy/60">
                <UserRound size={30} strokeWidth={1.75} />
              </span>
              <p className="text-sm font-medium">
                Add portrait at <code className="text-navy">src/assets/rashmi-about.jpg</code>
              </p>
            </div>
          )}
        </div>

        <figcaption className="mt-3 sm:mt-3.5 lg:mt-4 flex shrink-0 items-center justify-between gap-3 px-1 pb-0.5 lg:pb-1">
          <div>
            <p className="font-display text-lg sm:text-xl lg:text-2xl font-semibold leading-snug tracking-[-0.01em] text-navy">
              Rashmi Neogi
            </p>
            <p className="mt-0.5 text-sm sm:text-[0.95rem] lg:text-[1.0625rem] font-medium text-steel/90">
              Founder &amp; English Educator
            </p>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}