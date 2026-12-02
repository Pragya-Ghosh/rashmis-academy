import { ArrowUpRight, Play } from 'lucide-react';
import type { YouTubeChannelConfig } from './youtubeData';

interface ChannelOverviewProps {
  channel: YouTubeChannelConfig;
}

export default function ChannelOverview({ channel }: ChannelOverviewProps) {
  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[1.1rem] lg:rounded-[1.25rem] bg-gradient-to-br from-navy via-navy to-[#273859] p-6 sm:p-9 md:p-12 lg:aspect-video lg:p-14 text-cream">
      {/* Subtle warm & cool ambient accents inside the screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 sm:h-80 sm:w-80 rounded-full opacity-35 blur-3xl"
        style={{ background: 'var(--color-coral)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 sm:h-72 sm:w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: 'var(--color-periwinkle)' }}
      />

      {/* Top bar: channel badge & handle */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF0000] text-white">
            <Play size={12} fill="currentColor" className="ml-0.5" aria-hidden="true" />
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-cream">
            {channel.channelName}
          </span>
        </div>

        <span className="text-xs sm:text-sm font-medium tracking-wide text-cream/70">
          {channel.handle}
        </span>
      </div>

      {/* Center: overview copy & CTA */}
      <div className="relative z-10 mt-7 sm:mt-9 md:mt-10 lg:my-auto max-w-[42rem]">
        <h3 className="font-display text-[1.625rem] sm:text-3xl md:text-[2.15rem] lg:text-4xl font-semibold leading-[1.18] tracking-[-0.02em] text-cream text-balance">
          {channel.overviewHeadline}
        </h3>

        <p className="mt-3.5 sm:mt-4 text-[0.96875rem] sm:text-base lg:text-lg leading-[1.7] text-cream/80 text-pretty">
          {channel.overviewDescription}
        </p>

        <div className="mt-6 sm:mt-7">
          <a
            href={channel.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 sm:h-[3.25rem] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-terracotta hover:bg-terracotta-dark px-6 text-sm sm:text-base font-semibold text-white shadow-[0_14px_28px_-10px_rgba(0,0,0,0.4)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Explore YouTube Channel</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom: 3 channel content pillars (desktop only) */}
      <div className="hidden lg:grid relative z-10 grid-cols-3 gap-8 xl:gap-10 border-t border-white/12 pt-6">
        {channel.topics.map(({ title, detail }) => (
          <div key={title}>
            <p className="text-[0.95rem] font-semibold text-cream">
              {title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cream/70">
              {detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}