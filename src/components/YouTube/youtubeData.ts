export interface ChannelTopic {
  title: string;
  detail: string;
}

export interface YouTubeChannelConfig {
  channelName: string;
  handle: string;
  channelUrl: string;
  /**
   * Paste a specific 11-character YouTube video ID (e.g. "dQw4w9WgXcQ"),
   * OR leave empty and set `uploadsPlaylistId` (your channel ID with "UU" instead of "UC")
   * to automatically load the channel's latest upload.
   * Leave both empty to display the channel overview fallback.
   */
  latestVideoId?: string;
  uploadsPlaylistId?: string;
  videoTitle?: string;
  videoCaption?: string;
  overviewHeadline: string;
  overviewDescription: string;
  topics: ChannelTopic[];
}

export const YOUTUBE_CHANNEL: YouTubeChannelConfig = {
  channelName: "Rashmi's Academy",
  handle: '@rashmisacademy',
  channelUrl: 'https://www.youtube.com/@rashmisacademy',
  latestVideoId: '',
  uploadsPlaylistId: '',
  videoTitle: 'Latest Lesson from the Channel',
  videoCaption: 'Clear, step-by-step explanations for ICSE & CBSE English students.',
  overviewHeadline: 'Free Mini-Lessons & Exam Walkthroughs on YouTube',
  overviewDescription:
    'Alongside 1-on-1 classes, Rashmi shares bite-sized grammar breakdowns, poetry explanations, and answer-writing strategies so students can revise key concepts anytime.',
  topics: [
    {
      title: 'Grammar Decoded',
      detail: 'Transformation of sentences, prepositions, and tense rules made intuitive',
    },
    {
      title: 'Literature & Poetry',
      detail: 'Line-by-line context, themes, and stanza analysis for ICSE & CBSE texts',
    },
    {
      title: 'Exam Answer Framing',
      detail: 'How to structure comprehension and essay responses for full marks',
    },
  ],
};