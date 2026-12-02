import { useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Clapperboard, Crosshair, Heart, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Hero } from './components/Hero';
import { Figure } from './components/Figures';
import { Preview } from './components/Media';
import { accent, ContactCTA, Eyebrow, Magnetic, pad, Process, ServiceTags, SocialLinks, Stats, ToolMarquee, useMedia } from './components/ui';
import { projects } from './data/projects';
import { portfolioItems } from './data/portfolio-items';
import { services, subline, tagline } from './data/site';
import { servicePath } from './data/seo';

const serviceIcons = [Sparkles, Clapperboard, Heart, Crosshair];

export function SpaceGrid() {
  return <div className="space-grid">{services.map((service, index) => {
    const sample = projects.find(project => project.slug === service.feature) ?? projects.find(project => project.service.includes(service.id));
    const count = projects.filter(project => project.service.includes(service.id)).length + portfolioItems.filter(item => item.space === service.id).length;
    const Icon = serviceIcons[index];
    return <Link to={servicePath(service.id)} key={service.id} style={accent(service.color)} data-reveal data-cursor="View" className={`space-panel space-${service.color}`}>
      {sample && <div className="space-preview"><Preview poster={sample.thumbnail} video={sample.coverVideo} alt="" /></div>}
      <div className="space-content"><div className="space-top"><span><Icon size={17} /> SPACE {pad(index + 1)}</span><span>{pad(count)} {count === 1 ? 'PROJECT' : 'PROJECTS'}</span></div><div><h3>{service.title}<span>.</span></h3><p>{service.promise}</p></div><span className="space-arrow"><ArrowUpRight size={24} /></span></div>
    </Link>;
  })}</div>;
}

function FeaturedWork() {
  const desktop = useMedia('(min-width: 850px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const current = projects.find(project => project.slug === active);
  return <section className="featured pattern" id="work"><div className="wrap section-pad">
    <div className="section-heading"><div><Eyebrow>The work / selected</Eyebrow><h2 className="section-title">In the frame<span>.</span></h2></div><Magnetic to="/work" className="outline">View all work</Magnetic></div>
    <div className="featured-list" onPointerLeave={() => setActive(null)} onPointerMove={event => { if (preview.current) preview.current.style.transform = `translate3d(${Math.min(event.clientX + 25, window.innerWidth - 292)}px,${Math.min(event.clientY + 18, window.innerHeight - 210)}px,0)`; }}>
      {projects.slice(0, 8).map((project, index) => <article data-reveal className="featured-row" key={project.slug} onPointerEnter={() => setActive(project.slug)}>
        <Link to={`/work/${project.slug}`} className="featured-main" data-cursor={project.coverVideo ? 'Play' : 'View'}><span className="featured-index">{pad(index + 1)}</span><span className="feature-thumb"><img src={project.thumbnail} alt="" width="160" height="110" loading="lazy" /></span><span className="feature-title"><small>{project.industry}</small><strong>{project.title}</strong></span><ArrowUpRight className="featured-arrow" size={25} /></Link>
        <ServiceTags ids={project.service} />
      </article>)}
    </div>
    {desktop && <div ref={preview} className={`follow-preview ${current ? 'visible' : ''}`} aria-hidden="true">{current && <><img src={current.thumbnail} alt="" width="264" height="184" />{current.coverVideo && <Play size={24} fill="currentColor" />}</>}</div>}
  </div></section>;
}

function ServiceCards() {
  const phases = ['Create', 'Edit', 'Post', 'Advertise', 'Grow'];
  return <section className="services-home pattern" id="services"><div className="wrap section-pad">
    <div className="section-heading"><div><Eyebrow>Creative services</Eyebrow><h2 className="section-title">What I do<span>.</span></h2></div><p>Four connected disciplines, from the first frame to the next follower.</p></div>
    <div className="service-grid">{services.map((service, index) => { const Icon = serviceIcons[index]; return <article className="service-card" style={accent(service.color)} data-reveal key={service.id}>
      <div className="service-card-top"><Icon size={25} /><span>{pad(index + 1)} / SERVICE</span></div><h3><Link to={`/services#${service.id}`}>{service.title}</Link></h3><p>{service.description}</p><div className="mini-links"><Link to={`/services#${service.id}`}>Service details <ArrowUpRight size={15} /></Link><Link to={servicePath(service.id)}>See portfolio <ArrowUpRight size={15} /></Link></div>
    </article>; })}</div>
    <div className="workflow" aria-label={phases.join(' then ')}>{phases.map((phase, index) => <span style={{ '--order': index } as CSSProperties} key={phase}>{phase}{index < phases.length - 1 && <ArrowRight size={18} />}</span>)}</div>
  </div></section>;
}

export default function Home() {
  return <>
    <Hero />
    <div id="numbers"><Stats /></div>
    <section className="intro pattern" id="about"><div className="wrap section-pad intro-grid">
      <div><Eyebrow>Meet the creative</Eyebrow><div className="intro-avatar"><img src="/img/johnson-sunday.webp" alt="Johnson Sunday" width="465" height="559" loading="lazy"/><span>JOHNSON<br />SUNDAY.</span></div><SocialLinks contacts /></div>
      <div><h2 className="word-reveal" data-word-reveal>{tagline.split(' ').map((word, index) => <span key={`${word}-${index}`}>{word}{' '}</span>)}</h2><p>{subline}</p><Link className="text-link" to="/about">More about me <ArrowUpRight size={17} /></Link></div>
    </div></section>
    <section className="spaces pattern" id="portfolio"><div className="wrap section-pad">
      <div className="section-heading"><div><Eyebrow>Explore the portfolio</Eyebrow><h2 className="section-title">Four creative<br />spaces<span>.</span></h2></div><p>Explore each discipline on its own, or see how they come together in the work.</p></div>
      <SpaceGrid />
    </div></section>
    <FeaturedWork />
    <ServiceCards />
    <section className="experience-band pattern"><div className="wrap section-pad"><div><Eyebrow>Behind the work</Eyebrow><h2>5+ <em>years.</em></h2></div><div><p>Creating video, managing social accounts, and making paid social creative for brands that want to stand out.</p><Link className="text-link" to="/about#experience">Explore my experience <ArrowUpRight size={17} /></Link></div><Figure kind="spark" className="band-figure" /></div></section>
    <Process />
    <ToolMarquee />
    <ContactCTA />
  </>;
}
