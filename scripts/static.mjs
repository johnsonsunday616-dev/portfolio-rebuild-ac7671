import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pageMeta, personSchema, routes } from '../src/data/seo.ts';
import { projects } from '../src/data/projects.ts';
import { portfolioItems } from '../src/data/portfolio-items.ts';
import { cvUrl, services, siteName, siteUrl } from '../src/data/site.ts';

const output = 'dist';
const source = readFileSync(join(output, 'index.html'), 'utf8');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const videoPaths = (video) => video ? [video.poster, video.src, video.captions] : [];
const mediaPaths = (media) => media.type === 'image' ? [media.src] : videoPaths(media.src);
const assets = [
  '/favicon.svg', '/__forms.html', '/img/johnson-sunday.webp', '/img/portrait-cutout.webp', '/img/grain.svg', cvUrl,
  ...projects.flatMap(project => [project.thumbnail, ...videoPaths(project.coverVideo), ...mediaPaths(project.heroMedia), ...project.gallery.flatMap(mediaPaths), project.beforeAfter?.before, project.beforeAfter?.after]),
  ...portfolioItems.flatMap(item => [...mediaPaths(item), item.poster]),
];
for (const asset of new Set(assets)) {
  if (asset?.startsWith('/') && !existsSync(join(output, asset.slice(1)))) throw new Error(`Missing portfolio asset: ${asset}`);
}
const paths = new Set(routes.map(route => route.path));
if (paths.size !== routes.length) throw new Error('Some portfolio routes are duplicated.');
for (const service of services) {
  if (!paths.has(`/work/${service.feature}`)) throw new Error(`Missing featured project for ${service.title}: ${service.feature}`);
}
for (const project of projects) {
  if (project.nextProject && !paths.has(`/work/${project.nextProject}`)) throw new Error(`Missing next project: ${project.nextProject}`);
}

function render(path, target, notFound = false) {
  const { title, description, url, image, imageAlt } = pageMeta(path);
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:type" content="${path.startsWith('/work/') ? 'article' : 'website'}" />`,
    `<meta property="og:url" content="${escape(url)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${escape(image)}" />`,
    `<meta name="twitter:image:alt" content="${escape(imageAlt)}" />`,
    notFound ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${escape(url)}" />`,
    path === '/' ? `<script type="application/ld+json">${JSON.stringify(personSchema)}</script>` : '',
  ].join('\n');
  const html = source.replace(/<title>[^<]*<\/title>/, '').replace(/<meta name="description"[^>]*>/, '').replace('</head>', `${head}\n</head>`);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

for (const { path } of routes) render(path, join(output, path.slice(1), 'index.html'));
render('/404', join(output, '404.html'), true);
writeFileSync(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(({ path }) => `  <url><loc>${escape(siteUrl + path)}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(output, 'robots.txt'), `# ${siteName}\nUser-agent: *\nAllow: /\nDisallow: /__forms.html\nSitemap: ${siteUrl}/sitemap.xml\n`);
