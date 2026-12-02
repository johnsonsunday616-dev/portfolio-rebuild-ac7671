import type { Tool, ServiceId } from './site.ts';
import type { VideoSource } from './projects.ts';

export type PortfolioItem = {
  id: string; space: ServiceId; title: string; tools: Tool[]; platform?: string; caption?: string;
} & ({ type: 'video'; src: VideoSource; poster?: string } | { type: 'image'; src: string; poster?: string });

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'ai-video-ads',
    space: 'ai-video',
    title: 'AI Video Ad: Beet Root Gummies',
    type: 'video',
    src: {
      videoType: 'file',
      src: '/work/ai-video-ads/video.mp4',
      poster: '/work/ai-video-ads/cover.webp',
      vertical: true,
    },
    tools: [],
    caption: 'A short AI-animated ad that turns a coffee break into a roller-coaster ride before revealing the beetroot gummies.',
  },
];
