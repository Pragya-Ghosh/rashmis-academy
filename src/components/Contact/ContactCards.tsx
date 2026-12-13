import { ArrowUpRight, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../Hero/WhatsAppContact';
import type { ContactConfig } from './contactData';

interface ContactCardsProps {
  info: ContactConfig;
}

export default function ContactCards({ info }: ContactCardsProps) {
  return (
    <div className="border-y-2 border-navy divide-y divide-navy/20">
      {/* Row 1: WhatsApp & Phone */}
      <div className="py-7 sm:py-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-whatsapp" aria-hidden="true" />
            <p className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-steel/80">
              WhatsApp &amp; Phone
            </p>
          </div>

          <a
            href={info.phoneCallHref}
            className="mt-2 inline-block font-display text-2xl sm:text-3xl xl:text-[2.1rem] font-semibold tracking-tight tabular-nums text-navy transition-colors hover:text-terracotta"
          >
            {info.phoneDisplay}
          </a>

          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-steel/90 max-w-[28rem]">
            {info.phoneAvailability}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={info.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="stamp inline-flex h-12 items-center gap-2.5 bg-terracotta px-5 text-sm sm:text-base font-semibold text-white"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-whatsapp text-white">
              <WhatsAppIcon size={12} />
            </span>
            <span>WhatsApp</span>
          </a>

          <a
            href={info.phoneCallHref}
            className="stamp inline-flex h-12 items-center gap-2 bg-paper-card px-5 text-sm sm:text-base font-semibold text-navy [--stamp-shadow:var(--color-blush-deep)] hover:bg-highlight"
          >
            <Phone size={15} strokeWidth={2.2} aria-hidden="true" />
            <span>Call</span>
          </a>
        </div>
      </div>

      {/* Row 2: Email */}
      <a
        href={`mailto:${info.email}`}
        className="group py-7 sm:py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between transition-colors"
      >
        <div className="min-w-0">
          <p className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-steel/80">
            Email Address
          </p>

          <p className="mt-2 [overflow-wrap:anywhere] font-display text-xl sm:text-2xl font-semibold text-navy transition-colors group-hover:text-terracotta">
            {info.email}
          </p>

          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-steel/90 max-w-[28rem]">
            {info.emailNote}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center border-b-2 border-navy pb-0.5 text-sm sm:text-base font-semibold text-navy transition-colors group-hover:border-terracotta group-hover:text-terracotta">
          <span>Send Email</span>
          <ArrowUpRight
            size={17}
            strokeWidth={2.25}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </a>

      {/* Row 3: YouTube */}
      <a
        href={info.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group py-7 sm:py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between transition-colors"
      >
        <div className="min-w-0">
          <p className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-steel/80">
            YouTube Channel
          </p>

          <p className="mt-2 font-display text-xl sm:text-2xl font-semibold text-navy transition-colors group-hover:text-terracotta">
            {info.youtubeName}{' '}
            <span className="font-sans text-sm sm:text-base font-medium text-steel/80">
              ({info.youtubeHandle})
            </span>
          </p>

          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-steel/90 max-w-[28rem]">
            {info.youtubeNote}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center border-b-2 border-navy pb-0.5 text-sm sm:text-base font-semibold text-navy transition-colors group-hover:border-terracotta group-hover:text-terracotta">
          <span>Open Channel</span>
          <ArrowUpRight
            size={17}
            strokeWidth={2.25}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </a>
    </div>
  );
}