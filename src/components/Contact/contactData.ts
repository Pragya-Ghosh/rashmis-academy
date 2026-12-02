import { WHATSAPP_DISPLAY, WHATSAPP_LINK } from '../Hero/WhatsAppContact';
import { YOUTUBE_CHANNEL } from '../YouTube/youtubeData';

export interface ContactConfig {
  phoneDisplay: string;
  phoneCallHref: string;
  whatsappHref: string;
  phoneAvailability: string;
  email: string;
  emailNote: string;
  youtubeName: string;
  youtubeHandle: string;
  youtubeUrl: string;
  youtubeNote: string;
}

const DEMO_MESSAGE = "Hi Rashmi, I'd like to enquire about English classes.";

export const CONTACT_INFO: ContactConfig = {
  phoneDisplay: WHATSAPP_DISPLAY,
  phoneCallHref: `tel:${WHATSAPP_DISPLAY.replace(/[^\d+]/g, '')}`,
  whatsappHref: `${WHATSAPP_LINK}?text=${encodeURIComponent(DEMO_MESSAGE)}`,
  phoneAvailability: 'Available for both WhatsApp messages & direct voice calls',
  email: 'rashmisacademy.english@gmail.com',
  emailNote: 'For syllabus queries, batch timings, or parent consultations',
  youtubeName: YOUTUBE_CHANNEL.channelName,
  youtubeHandle: YOUTUBE_CHANNEL.handle,
  youtubeUrl: YOUTUBE_CHANNEL.channelUrl,
  youtubeNote: 'Free grammar lessons, poetry explanations & exam walkthroughs',
};