import { ArrowUpRight, Play } from 'lucide-react';
import type { YouTubeChannelConfig } from './youtubeData';
import ChannelOverview from './ChannelOverview';

interface VideoStageProps {
  channel: YouTubeChannelConfig;
}

export default function VideoStage({ channel }: VideoStageProps) {
  const videoId = channel.latestVideoId?.trim();
  const playlistId = channel.uploadsPlaylistId?.trim();

  const embedSrc = videoId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`
    : playlistId
      ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}&rel=0`
      : null;

  return (
    <div className="relative w-full">
      {/* Warm coral + lavender backlight matching Hero & About */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 sm:-inset-6 -z-10 rounded-[2.25rem] opacity-80 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, color-mix(in srgb, var(--color-coral) 32%, transparent), color-mix(in srgb, var(--color-lavender) 26%, transparent) 68%, transparent)',
        }}
      />

      <figure className="relative rounded-[1.5rem] lg:rounded-[1.75rem] border border-white/80 bg-white/65 p-2.5 sm:p-3.5 lg:p-4 backdrop-blur-xl shadow-[0_24px_48px_-20px_rgba(30,43,69,0.22)]">
        {embedSrc ? (
          <>
            <div className="relative aspect-video w-full overflow-hidden rounded-[1.1rem] lg:rounded-[1.25rem] bg-navy">
              <iframe
                src={embedSrc}
                title={channel.videoTitle || `${channel.channelName} latest video`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <figcaption className="mt-3.5 sm:mt-4 flex flex-col gap-3 px-1.5 pb-0.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start sm:items-center gap-3">
                <span className="mt-0.5 sm:mt-0 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF0000]/12 text-[#D90000]">
                  <Play size={16} fill="currentColor" className="ml-0.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-navy">
                    {channel.videoTitle || 'Latest Video'}
                  </p>
                  {channel.videoCaption && (
                    <p className="mt-0.5 text-sm text-steel/85">
                      {channel.videoCaption}
                    </p>
                  )}
                </div>
              </div>

              <a
                href={channel.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-navy/15 bg-white/70 px-4 py-2 text-sm font-semibold text-navy hover:border-terracotta/40 hover:text-terracotta transition-colors"
              >
                <span>Visit Channel</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </figcaption>
          </>
        ) : (
          <ChannelOverview channel={channel} />
        )}
      </figure>
    </div>
  );
}