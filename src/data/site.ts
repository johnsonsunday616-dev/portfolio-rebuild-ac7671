export const siteName = 'Johnson Sunday — Creative Portfolio';
export const siteDescription = 'AI video, short-form editing, social media management, and Meta ads by Johnson Sunday.';
export const siteUrl = 'https://portfolio-rebuild-ac7671.netlify.app';
export const tagline = 'I create content and ads that turn attention into growth.';
export const subline = 'AI-powered video, video editing, social media management and Meta (Facebook and Instagram) ads for eCommerce, SaaS, fitness, beauty and creator brands that want to look bigger than a one-person team.';

export const contact = {
  whatsapp: 'https://wa.me/2349068795858',
  email: 'mailto:johnsonsunday616@gmail.com',
  phone: 'tel:+2349068795858',
  emailLabel: 'johnsonsunday616@gmail.com',
  phoneLabel: '+2349068795858',
};
export const whatsappProject = `${contact.whatsapp}?text=${encodeURIComponent('Hi Johnson, I’d like to talk about a project.')}`;

export const socials: { label: string; url?: string }[] = [
  { label: 'Instagram' }, { label: 'TikTok' }, { label: 'YouTube' }, { label: 'LinkedIn' }, { label: 'Facebook' },
];

export const cvUrl: string | undefined = undefined;
export const experience: { role: string; company: string; dates: string; achievement: string }[] = [];
export const experienceTemplate = { role: '[FILL IN: role]', company: '[FILL IN: company or Freelance]', dates: '[FILL IN: dates]', achievement: '[FILL IN: one-line achievement]' };

export const figures = [
  { value: 5, label: 'Years of experience', icon: 'spark' },
  { value: 10, label: 'Accounts managed', icon: 'users' },
  { value: 100, label: 'Videos edited', icon: 'video' },
  { value: 4400, label: 'Followers grown for one Shopify brand', icon: 'trend' },
] as const;

export const brandTypes = ['eCommerce', 'Beauty', 'Fitness', 'SaaS', 'Shopify', 'Creators'];

export const process = [
  { title: 'Research', detail: 'Understand the brand, audience, and goals before making a single asset.' },
  { title: 'Strategy', detail: 'Set a plan for content, messaging, and creative direction based on what the audience needs to see.' },
  { title: 'Production and Launch', detail: 'Create the video and social assets, prepare them for the right placements, and get them live.' },
  { title: 'Optimization', detail: 'Review engagement and performance, then improve the next round of creative.' },
];

export const tools = {
  'Veo 3': 'https://deepmind.google/models/veo/',
  Runway: 'https://runway.com/',
  HeyGen: 'https://www.heygen.com/',
  Sora: 'https://openai.com/sora/',
  Midjourney: 'https://www.midjourney.com/',
  ElevenLabs: 'https://elevenlabs.io/',
  'Premiere Pro': 'https://www.adobe.com/products/premiere.html',
  'After Effects': 'https://www.adobe.com/products/aftereffects.html',
  CapCut: 'https://www.capcut.com/',
  Canva: 'https://www.canva.com/',
  'Meta Ads Manager': 'https://www.facebook.com/business/tools/ads-manager',
  'Meta Business Suite': 'https://www.facebook.com/business/tools/meta-business-suite',
  'Meta Pixel': 'https://www.facebook.com/business/tools/meta-pixel',
  'Google Analytics': 'https://marketingplatform.google.com/about/analytics/',
  Notion: 'https://www.notion.com/',
} as const;

export type Tool = keyof typeof tools;
export type ServiceId = 'ai-video' | 'ai-video-editing' | 'social-media' | 'meta-ads';

export const services: { id: ServiceId; space: string; title: string; short: string; heading: [string, string]; color: string; promise: string; description: string; audience: string; approach: string; deliverables: string; includes: string[]; tools: Tool[]; feature: string; }[] = [
  {
    id: 'ai-video', space: 'ai-video', title: 'AI Video Creator', short: 'AI Video', heading: ['AI Video', 'Creator.'], color: 'violet',
    promise: 'Cinematic AI videos built to turn heads and sell.',
    description: 'AI UGC, product stories and short-form campaigns that look like they came from a full studio.',
    audience: 'Brands and agencies that need polished product storytelling without a traditional shoot.',
    approach: 'We align on the audience, write the story, generate the visuals and voices, then refine the best cut.',
    deliverables: 'Channel-ready video exports, approved scripts, and creative variants agreed in the brief.',
    includes: ['AI UGC ads', 'Product videos', 'Short-form videos', 'Explainer videos', 'Promotional campaigns'],
    tools: ['Veo 3', 'Runway', 'HeyGen', 'Sora', 'Midjourney', 'ElevenLabs'], feature: 'ai-product-advertisement',
  },
  {
    id: 'ai-video-editing', space: 'video-editing', title: 'AI Video Editing', short: 'Video Editing', heading: ['AI Video', 'Editing.'], color: 'lime',
    promise: 'Hook-first edits made for the way people watch.',
    description: 'Turn raw or AI-generated footage into sharp, natural short-form video with rhythm, clarity and intent.',
    audience: 'Creators and teams with raw footage, long-form recordings or AI drafts that need a finishing pass.',
    approach: 'Find the strongest opening, shape the pacing, and finish captions, sound and motion for the placement.',
    deliverables: 'Finished edits, captioned exports and versions sized for Reels, TikTok or Shorts.',
    includes: ['Reels, TikTok and Shorts','Hook-first cuts', 'Captions and subtitles', 'Sound design and voiceover sync', 'Polishing AI footage', 'Long-form repurposing', 'Motion graphics'],
    tools: ['Premiere Pro', 'After Effects', 'CapCut'], feature: 'ai-product-marketing',
  },
  {
    id: 'social-media', space: 'social-media', title: 'Social Media Management', short: 'Social Media', heading: ['Social Media', 'Management.'], color: 'aqua',
    promise: 'Turn a busy feed into a brand people come back to.',
    description: 'Give your channels a clear voice, a consistent publishing rhythm and a reason for people to follow.',
    audience: 'Founders, Shopify brands and creative teams that want an organized presence and a growing community.',
    approach: 'Audit the feed, define content pillars and a publishing cadence, then learn from the audience as we go.',
    deliverables: 'A content calendar, publishing and community workflows, and regular analytics reports.',
    includes: ['Social strategy', 'Content calendars', 'Community management', 'Brand voice', 'Trend research', 'Analytics reporting'],
    tools: ['Meta Business Suite', 'Canva', 'Notion', 'Google Analytics'], feature: 'brand-campaign-design',
  },
  {
    id: 'meta-ads', space: 'meta-ads', title: 'Meta Ads', short: 'Meta Ads', heading: ['Meta', 'Ads.'], color: 'tangerine',
    promise: 'Build Facebook and Instagram ads worth stopping for.',
    description: 'Pair creative testing with a paid social setup that makes it easier to see what is working.',
    audience: 'Brands looking to launch or improve Facebook and Instagram campaigns with fresh ad creative.',
    approach: 'Align on the audience and conversion goals, check tracking, launch creative tests, and use the results to prioritize changes.',
    deliverables: 'Campaign setup, a creative testing plan, tracking checks, and weekly performance reporting.',
    includes: ['Facebook and Instagram campaign setup', 'Audience research and targeting', 'Creative and hook testing', 'Meta Pixel and conversion tracking', 'Retargeting', 'Budget optimisation', 'Weekly reporting'],
    tools: ['Meta Ads Manager', 'Meta Pixel', 'Meta Business Suite'], feature: 'fitness-ads',
  },
];
