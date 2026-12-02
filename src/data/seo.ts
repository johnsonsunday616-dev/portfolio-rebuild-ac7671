import { siteUrl, siteDescription, services, type ServiceId } from './site.ts';
import { projects } from './projects.ts';

export const routes = [
  { path: '/', title: 'Johnson Sunday — AI Video Creator, Editor & Social Media Specialist', description: siteDescription },
  { path: '/portfolio', title: 'Portfolio', description: 'Explore four creative spaces: AI video, AI video editing, social media management, and Meta ads.' },
  { path: '/work', title: 'Selected Work', description: 'Watch AI UGC ads and short-form edits, and explore social media growth and paid social creative case studies.' },
  { path: '/services', title: 'Services', description: 'AI video production, AI video editing, social media management, and Facebook and Instagram ads.' },
  { path: '/about', title: 'About', description: 'Meet Johnson Sunday, an AI video creator, AI video editor, social media manager and Meta ads specialist.' },
  { path: '/contact', title: 'Start a Project', description: 'Get in touch with Johnson Sunday about AI video, editing, social media management, or Meta ads.' },
  ...services.map(service => ({ path: `/portfolio/${service.space}`, title: `${service.title} Portfolio`, description: service.description })),
  ...projects.map(project => ({ path: `/work/${project.slug}`, title: project.title, description: project.shortDescription })),
];

export function pageMeta(path: string) {
  const route = routes.find(entry => entry.path === path) ?? { path, title: 'Page Not Found', description: 'This page could not be found. Discover the work of Johnson Sunday.' };
  const service = services.find(service => `/portfolio/${service.space}` === route.path);
  const project = projects.find(project => `/work/${project.slug}` === route.path || project.slug === service?.feature);
  const image = project?.thumbnail ?? '/img/johnson-sunday.webp';
  return { ...route, title: route.path === '/' ? route.title : `${route.title} — Johnson Sunday`, url: `${siteUrl}${route.path}`, image: new URL(image, siteUrl).href, imageAlt: project?.heroMedia.alt ?? 'Portrait of Johnson Sunday' };
}

export const personSchema = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Johnson Sunday', url: siteUrl,
  image: `${siteUrl}/img/johnson-sunday.webp`,
  jobTitle: 'AI Video Creator, AI Video Editor, Social Media Manager and Meta Ads Specialist',
  description: 'Independent creative specialist with 5+ years of experience.',
  knowsAbout: services.map(service => service.title),
};

export const servicePath = (id: ServiceId) => `/portfolio/${services.find(service => service.id === id)?.space ?? 'ai-video'}`;
