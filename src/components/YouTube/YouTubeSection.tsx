import { YOUTUBE_CHANNEL, type YouTubeChannelConfig } from './youtubeData';
import VideoStage from './VideoStage';

interface YouTubeSectionProps {
  channel?: YouTubeChannelConfig;
}

export default function YouTubeSection({ channel = YOUTUBE_CHANNEL }: YouTubeSectionProps) {
  return (
    <section
      id="videos"
      aria-labelledby="youtube-heading"
      className="relative isolate w-full scroll-mt-24 overflow-hidden bg-sky-mist/45 py-16 sm:py-24 md:py-28 lg:py-32 px-6 sm:px-12 lg:px-16 xl:px-24"
    >
      {/* Ambient background glows matching Hero & About */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-48 top-16 h-[34rem] w-[34rem] rounded-full bg-lavender/50 blur-[135px]" />
        <div className="absolute -right-56 bottom-8 h-[32rem] w-[32rem] rounded-full bg-periwinkle/45 blur-[135px]" />
      </div>

      <div className="lg:mx-[2vw] xl:mx-[4vw]">
        <div>
          <p className="text-[0.95rem] md:text-base xl:text-lg 2xl:text-xl font-semibold tracking-wide text-terracotta-dark lg:text-terracotta">
            Learn With Rashmi
          </p>

          <h2
            id="youtube-heading"
            className="mt-2.5 font-display text-3xl sm:text-4xl md:text-[2.5rem] xl:text-[2.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-navy"
          >
            Watch &amp; Revise at Your Own Pace
          </h2>

          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-[1.72] text-steel">
            Step-by-step video lessons covering ICSE and CBSE grammar, literature, and exam strategies directly from our YouTube channel.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          <VideoStage channel={channel} />
        </div>
      </div>
    </section>
  );
}