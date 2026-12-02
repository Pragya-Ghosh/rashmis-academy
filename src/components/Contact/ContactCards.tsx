import { ArrowUpRight, Mail, Phone, Play } from 'lucide-react';
import { WhatsAppIcon } from '../Hero/WhatsAppContact';
import type { ContactConfig } from './contactData';

interface ContactCardsProps {
  info: ContactConfig;
}

export default function ContactCards({ info }: ContactCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:gap-7">
      <div className="relative flex flex-col justify-between gap-6 rounded-[1.5rem] lg:rounded-[1.75rem] border border-white/85 bg-white/75 p-5 sm:p-7 md:flex-row md:items-center md:gap-8 md:p-8 lg:flex-col lg:items-stretch lg:justify-between lg:gap-6 lg:p-7 xl:p-8 backdrop-blur-xl shadow-[0_24px_48px_-20px_rgba(30,43,69,0.2)]">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
              <WhatsAppIcon size={20} />
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/85 px-3.5 py-1.5 text-sm font-semibold tracking-wide text-navy/85">
              <span className="h-2 w-2 rounded-full bg-whatsapp" aria-hidden="true" />
              <span>WhatsApp &amp; Call</span>
            </span>
          </div>

          <div className="mt-4 lg:mt-5">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-steel/70">
              Phone Number
            </p>

            <a
              href={info.phoneCallHref}
              className="mt-1.5 block font-display text-[1.65rem] sm:text-3xl lg:text-[1.65rem] xl:text-[1.9rem] font-semibold tracking-tight tabular-nums text-navy hover:text-terracotta-dark transition-colors"
            >
              {info.phoneDisplay}
            </a>

            <p className="hidden md:block mt-1.5 text-base leading-relaxed text-steel max-w-[28rem]">
              {info.phoneAvailability}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 md:w-56 md:shrink-0 md:flex-col md:items-stretch lg:grid lg:w-full lg:grid-cols-2 lg:gap-2.5">
          <a
            href={info.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-navy hover:bg-navy-light px-4 text-sm font-semibold text-cream shadow-[0_14px_28px_-10px_color-mix(in_srgb,var(--color-navy)_45%,transparent)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
              <WhatsAppIcon size={12} />
            </span>
            <span className="sm:hidden lg:inline">WhatsApp</span>
            <span className="hidden sm:inline lg:hidden">Message on WhatsApp</span>
          </a>

          <a
            href={info.phoneCallHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-navy/15 bg-white/85 hover:border-terracotta/45 hover:text-terracotta-dark px-4 text-sm font-semibold text-navy transition-colors duration-200"
          >
            <Phone size={15} strokeWidth={2.1} aria-hidden="true" className="shrink-0" />
            <span className="sm:hidden lg:inline">Call</span>
            <span className="hidden sm:inline lg:hidden">Call Directly</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2 md:gap-5 lg:contents">
        <a
          href={`mailto:${info.email}`}
          className="group flex items-center gap-3.5 sm:gap-4 rounded-2xl md:rounded-[1.5rem] lg:rounded-[1.75rem] border border-white/85 bg-white/75 p-4 sm:p-5 md:flex-col md:items-stretch md:justify-between md:p-6 lg:p-7 xl:p-8 backdrop-blur-xl shadow-[0_18px_40px_-22px_rgba(30,43,69,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/30"
        >
          <div className="flex items-center justify-between md:w-full">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracotta/12 text-terracotta-dark">
              <Mail size={20} strokeWidth={2} aria-hidden="true" />
            </span>

            <span className="hidden md:inline-flex items-center gap-1.5 text-sm lg:text-[0.9375rem] font-semibold text-steel/80 transition-colors group-hover:text-terracotta-dark">
              Send Email
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>

          <div className="min-w-0 flex-1 md:mt-5">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-steel/70">
              Email Address
            </p>
            <p className="mt-0.5 md:mt-1.5 truncate md:whitespace-normal md:[overflow-wrap:anywhere] font-display text-[0.98rem] sm:text-lg xl:text-xl font-semibold leading-snug text-navy group-hover:text-terracotta-dark transition-colors">
              {info.email}
            </p>
            <p className="hidden md:block md:mt-1.5 text-base leading-relaxed text-steel/85">
              {info.emailNote}
            </p>
          </div>

          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="shrink-0 text-steel/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta-dark md:hidden"
          />
        </a>

        <a
          href={info.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3.5 sm:gap-4 rounded-2xl md:rounded-[1.5rem] lg:rounded-[1.75rem] border border-white/85 bg-white/75 p-4 sm:p-5 md:flex-col md:items-stretch md:justify-between md:p-6 lg:p-7 xl:p-8 backdrop-blur-xl shadow-[0_18px_40px_-22px_rgba(30,43,69,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/30"
        >
          <div className="flex items-center justify-between md:w-full">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF0000]/12 text-[#D90000]">
              <Play size={18} fill="currentColor" className="ml-0.5" aria-hidden="true" />
            </span>

            <span className="hidden md:inline-flex items-center gap-1.5 text-sm lg:text-[0.9375rem] font-semibold text-steel/80 transition-colors group-hover:text-terracotta-dark">
              Open Channel
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>

          <div className="min-w-0 flex-1 md:mt-5">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-steel/70">
              YouTube Channel
            </p>
            <p className="mt-0.5 md:mt-1.5 truncate md:whitespace-normal font-display text-[0.98rem] sm:text-lg xl:text-xl font-semibold leading-snug text-navy group-hover:text-terracotta-dark transition-colors">
              {info.youtubeName}{' '}
              <span className="font-sans text-xs sm:text-sm font-medium text-steel/80">
                ({info.youtubeHandle})
              </span>
            </p>
            <p className="hidden md:block md:mt-1.5 text-base leading-relaxed text-steel/85">
              {info.youtubeNote}
            </p>
          </div>

          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="shrink-0 text-steel/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta-dark md:hidden"
          />
        </a>
      </div>
    </div>
  );
}