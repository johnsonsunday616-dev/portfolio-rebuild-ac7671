import type { ServiceId, Tool } from './site.ts';

export type VideoSource =
  | { videoType: 'file' | 'url'; src: string; poster: string; vertical?: boolean; captions?: string }
  | { videoType: 'embed'; provider: 'youtube' | 'vimeo'; id: string; poster: string; vertical?: boolean };

export type Media = { type: 'image'; src: string; alt: string } | { type: 'video'; src: VideoSource; alt: string };

export type Project = {
  slug: string; title: string; service: ServiceId[]; industry: string; year?: string; client?: string;
  role: string[]; tags: string[]; tools?: Tool[]; platform?: string; thumbnail: string; coverVideo?: VideoSource;
  heroMedia: Media; shortDescription: string; challenge: string; strategy: string[]; results: string[];
  metrics: { label: string; value: string }[];
  adMetrics?: { spend: string; reach: string; ctr: string; cpa: string; roas: string };
  beforeAfter?: { before: string; after: string; ratio?: string };
  gallery: Media[]; liveLink?: string; nextProject?: string;
};

type Seed = Omit<Project, 'thumbnail' | 'coverVideo' | 'heroMedia' | 'gallery' | 'beforeAfter'> & { alt: string; video?: 'vertical' | 'wide'; comparison?: boolean };

function seed({ alt, video, comparison, ...project }: Seed): Project {
  const base = `/work/${project.slug}`;
  const thumbnail = `${base}/cover.webp`;
  const coverVideo: VideoSource | undefined = video ? { videoType: 'file', src: `${base}/video.mp4`, poster: thumbnail, vertical: video === 'vertical' } : undefined;
  const heroMedia: Media = coverVideo ? { type: 'video', src: coverVideo, alt } : { type: 'image', src: thumbnail, alt };
  return {
    ...project, thumbnail, coverVideo, heroMedia, gallery: [heroMedia],
    beforeAfter: comparison ? { before: `${base}/before.webp`, after: `${base}/after.webp`, ratio: '1 / 2' } : undefined,
  };
}

export const projects: Project[] = [
  seed({
    slug: 'ai-product-advertisement', title: 'AI Product Advertisement Campaign', service: ['ai-video', 'ai-video-editing', 'meta-ads'], industry: 'Beauty / eCommerce',
    shortDescription: 'AI-powered product videos built for Instagram Reels, TikTok Ads, and paid campaigns.',
    alt: 'AI-generated UGC-style skincare product advertisement', video: 'vertical', platform: 'Reels / TikTok',
    role: ['AI Video', 'Scriptwriting', 'Visual Direction', 'Editing'], tags: ['AI UGC', 'Product Video'],
    challenge: 'The brand had strong products but no in-house capacity to produce enough ad creative to keep paid campaigns fresh.',
    strategy: ['AI-generated product hero shots', 'Script variations by audience segment', 'UGC-style AI avatar reads'],
    results: ['Short-form ad variations', 'Hooks tested across TikTok and Reels', 'Weekly creative refresh cycle'], metrics: [],
  }),
  seed({
    slug: 'shopify-brand-growth', title: 'Shopify Brand Growth', service: ['social-media'], industry: 'Shopify / eCommerce',
    shortDescription: 'Social content strategy that took a Shopify brand from 19 followers to 4,400+ in one growth cycle.',
    alt: 'Shopify brand Instagram profiles before and after: 19 followers to 4,438', comparison: true, platform: 'Instagram',
    role: ['Strategy', 'Product Videos', 'Social Planning'], tags: ['Growth', 'Content Strategy'],
    challenge: 'A growing Shopify store was posting inconsistently, with no clear brand voice across platforms.',
    strategy: ['Built a content calendar', 'Defined a consistent visual and voice system', 'Mapped content to the customer journey, not just the feed'],
    results: ['Daily posting cadence across Instagram and TikTok', 'Weekly product-spotlight video series', 'Monthly analytics review with the founder'],
    metrics: [{ label: 'Starting followers', value: '19' }, { label: 'Followers reached', value: '4,438+' }],
  }),
  seed({
    slug: 'brand-campaign-design', title: 'Graphic Design for Brand Campaigns', service: ['social-media'], industry: 'Food / Lifestyle',
    shortDescription: 'Scroll-stopping social creatives, promo posters and campaign key visuals for food and lifestyle brands.',
    alt: 'Purple-branded food campaign posters and social creatives',
    role: ['Social Creatives', 'Poster Design', 'Brand Visuals', 'Campaign Art Direction'], tags: ['Social Creatives', 'Campaign Design'],
    challenge: 'The brand’s posts looked different every week — no shared colour system, type or layout logic across campaigns.',
    strategy: ['Locked a colour and type system across every creative', 'Built reusable poster and story templates', 'Art-directed product photography treatment'],
    results: ['Full campaign design set for seasonal promos', 'Menu, offer and holiday creatives', 'Story and feed variants of every key visual'], metrics: [],
  }),
  seed({
    slug: 'better-content-growth', title: 'Growing a Brand Through Better Content', service: ['social-media'], industry: 'Brand Growth',
    shortDescription: 'Fixing an engagement plateau with a content system built around consistency, not volume.',
    alt: 'TikTok profiles showing follower growth from 27.5K to 32.1K', comparison: true, platform: 'TikTok',
    role: ['Content Strategy', 'UGC-Style Ads', 'Social Campaigns'], tags: ['Growth', 'TikTok'],
    challenge: 'The brand had real products but struggled to create content that captured customer attention — posting often wasn’t translating into engagement.',
    strategy: ['Short-form video concepts', 'Product storytelling framework', 'AI-generated creative assets', 'Structured posting strategy'],
    results: ['Product videos', 'UGC-style ads', 'Coordinated social campaigns', 'Promotional creatives'],
    metrics: [{ label: 'Before: TikTok followers', value: '27.5K' }, { label: 'After: TikTok followers', value: '32.1K' }],
  }),
  seed({
    slug: 'ai-product-marketing', title: 'AI-Powered Video Campaign for Product Marketing', service: ['ai-video', 'ai-video-editing'], industry: 'Product Marketing',
    shortDescription: 'High-quality advertising video, produced without a traditional production budget.',
    alt: 'Cinematic AI-powered product marketing campaign video', video: 'wide',
    role: ['AI Avatars', 'AI Visuals', 'Voice Generation', 'Video Editing'], tags: ['Product Video', 'Explainer'],
    challenge: 'The company needed high-quality advertising video without the cost of traditional production.',
    strategy: ['AI avatar presenters for product explainers', 'AI-generated visual backdrops', 'Voice generation for multilingual variants'],
    results: ['Full campaign produced through an AI-assisted pipeline', 'Creative variations for testing', 'Rapid iteration based on early performance'], metrics: [],
  }),
  seed({
    slug: 'fitness-ads', title: 'Fitness Ads Content', service: ['ai-video', 'meta-ads'], industry: 'Fitness',
    shortDescription: 'Short-form fitness ad creative built to stop the scroll and drive sign-ups.',
    alt: 'Short-form fitness and nutrition advertising video', video: 'vertical',
    role: ['Ad Creative', 'Short-Form Video', 'Hook Testing'], tags: ['Paid Social Creative', 'Short-form'],
    challenge: 'The studio had great in-person energy that wasn’t translating into paid ad performance.',
    strategy: ['Hook-first ad scripts tied to fitness pain points', 'Batched ad creative', 'Comment and direct-message flows for bookings'],
    results: ['Short-form ad creatives', 'Local geo-targeted ad sets', 'Comment-to-message booking flow'], metrics: [],
  }),
];

export const projectTemplates = {
  metaAds: {
    slug: '[FILL IN: unique project slug]', title: 'Meta Ads Case Study', service: ['meta-ads'] as ServiceId[],
    industry: '[FILL IN: industry]', client: '[FILL IN: approved client name]', year: '[FILL IN: year]',
    challenge: '[FILL IN: problem and campaign goal]', strategy: ['[FILL IN: audience, creative and tracking approach]'],
    results: ['[FILL IN: verified outcome]'],
    adMetrics: { spend: '[FILL IN: verified spend]', reach: '[FILL IN: verified reach]', ctr: '[FILL IN: verified CTR]', cpa: '[FILL IN: verified CPA]', roas: '[FILL IN: verified ROAS]' },
    gallery: ['[FILL IN: approved Ads Manager screenshots and ad creatives]'],
  },
  videoEditing: {
    slug: '[FILL IN: unique project slug]', title: 'Video Editing Before/After', service: ['ai-video-editing'] as ServiceId[],
    beforeAfter: { before: '[FILL IN: approved raw frame or footage]', after: '[FILL IN: matching finished frame or footage]' },
    tools: ['[FILL IN: verified editing software]'], platform: '[FILL IN: platform]',
  },
};
