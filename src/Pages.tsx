import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clapperboard, Download, Link2, Mail, MessageCircle, Phone, Search, Send } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SpaceGrid } from './Home';
import { Figure } from './components/Figures';
import { Comparison, Lightbox, MediaButton, WorkCard } from './components/Media';
import { accent, ContactCTA, Eyebrow, external, Magnetic, MetricValue, pad, PageIntro, Process, ServiceTags, SpaceLinks, ToolChips, ToolMarquee } from './components/ui';
import { projects, type Project } from './data/projects';
import { portfolioItems } from './data/portfolio-items';
import { contact, cvUrl, experience, services, socials, subline, tagline, whatsappProject } from './data/site';
import { servicePath } from './data/seo';

export function Portfolio() {
  return <><PageIntro label="Portfolio index" title="Four creative spaces" description="Explore the work by discipline, from the first frame of an AI video to the creative behind a Meta campaign."><Magnetic to="/work">See all projects</Magnetic></PageIntro><section className="spaces pattern"><div className="wrap section-pad"><SpaceGrid /></div></section><ContactCTA /></>;
}

function projectFilters(project: Project) {
  return [...project.tags, ...(project.tools ?? []), ...(project.platform ? [project.platform] : [])];
}

export function Space() {
  const { space } = useParams();
  const [params, setParams] = useSearchParams();
  const service = services.find(item => item.space === space);
  if (!service) return <NotFound />;
  const cases = projects.filter(project => project.service.includes(service.id));
  const quick = portfolioItems.filter(item => item.space === service.id);
  const allTags = [...new Set([...cases.flatMap(projectFilters), ...quick.flatMap(item => [...item.tools, ...(item.platform ? [item.platform] : [])])])];
  const filter = params.get('filter') ?? '';
  const activeFilter = allTags.includes(filter) ? filter : '';
  const filtered = activeFilter ? cases.filter(project => projectFilters(project).includes(activeFilter)) : cases;
  const quickFiltered = activeFilter ? quick.filter(item => item.platform === activeFilter || item.tools.some(tool => tool === activeFilter)) : quick;
  const editComparisons = service.id === 'ai-video-editing' ? filtered.filter(project => project.beforeAfter) : [];
  const heroMetric = service.id === 'social-media' ? { value: '4,400+', label: 'Followers grown for one Shopify brand' } : service.id === 'ai-video-editing' ? { value: '100+', label: 'Videos edited' } : service.id === 'ai-video' ? { value: '5+', label: 'Years of experience' } : null;

  return <><PageIntro label={`Portfolio / space ${pad(services.indexOf(service) + 1)}`} title={service.title} description={service.promise} color={service.color} className={`space-intro theme-${service.color}`}>
    {heroMetric && <div className="inline-stat"><strong><MetricValue value={heroMetric.value} /></strong>{heroMetric.label}</div>}
    <Magnetic to={`/contact?service=${service.id}`}>Start a project</Magnetic>
  </PageIntro><section className={`space-work pattern layout-${service.space}`} style={accent(service.color)}><div className="wrap section-pad">
    <div className="section-heading"><div><Eyebrow>Inside the space</Eyebrow><h2 className="section-title">Selected work<span>.</span></h2></div><Link className="text-link" to="/portfolio"><ArrowLeft size={17} /> All spaces</Link></div>
    <div className="filters" aria-label="Filter this space">{['', ...allTags].map(tag => <button type="button" className={tag === activeFilter ? 'selected' : ''} key={tag} aria-pressed={tag === activeFilter} onClick={() => setParams(tag ? { filter: tag } : {}, { replace: true, preventScrollReset: true })}>{tag || 'All'}</button>)}</div>
    <div className="work-grid">{filtered.map((project, index) => <WorkCard project={project} order={index} key={project.slug} />)}{quickFiltered.map(item => <article className="work-card quick-card" key={item.id}><MediaButton media={item.type === 'image' ? { type: 'image', src: item.src, alt: item.title } : { type: 'video', src: item.src, alt: item.title }} /><div className="work-card-info"><span className="micro">{item.platform ?? service.short}</span><h3>{item.title}</h3>{item.caption && <p>{item.caption}</p>}<ToolChips items={item.tools} /></div></article>)}</div>
    {service.id === 'social-media' && !activeFilter && <SocialSamples />}
    {service.id === 'meta-ads' && !activeFilter && <><AdsMetrics /><div className="coming-soon"><Eyebrow>Coming soon</Eyebrow><h3>Ads Manager case study</h3><p>Campaign reporting and screenshots will appear here once they are cleared to share.</p></div></>}
    {editComparisons.map(project => project.beforeAfter && <div className="social-samples edit-comparison" key={project.slug}><div><Eyebrow>Editing before / after</Eyebrow><h3>{project.title}</h3><p>Drag the slider to compare the original and finished frames.</p><Link className="text-link" to={`/work/${project.slug}`}>See full project <ArrowUpRight size={17} /></Link></div><Comparison {...project.beforeAfter} /></div>)}
    {service.id === 'ai-video-editing' && !activeFilter && !editComparisons.length && <div className="coming-soon"><Eyebrow>Coming soon</Eyebrow><h3>From raw footage to finished edit</h3><p>A side-by-side editing breakdown is on the way.</p></div>}
    <div className="section-neighbors"><Eyebrow>Keep exploring</Eyebrow><SpaceLinks current={service.id} /></div>
  </div></section><ContactCTA /></>;
}

function SocialSamples() {
  const [compare, setCompare] = useState(false);
  const reference = projects.find(project => project.slug === 'shopify-brand-growth')!;
  return <div className="social-samples" data-reveal><div><Eyebrow>Social media management</Eyebrow><h3>What changed in the feed.</h3><p>Compare the original Instagram screenshots, or explore a sample content calendar.</p><button className="magnetic outline" onClick={() => setCompare(true)}>Compare screenshots <ArrowUpRight size={17} /></button></div><div className="sample-calendar"><span className="micro">Sample / Weekly content calendar</span>{['Behind the scenes', 'Product spotlight', 'Community Q&A', 'Short-form story', 'Campaign recap'].map((item, index) => <div key={item}><span>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][index]}</span><strong>{item}</strong></div>)}</div>{compare && reference.beforeAfter && <Lightbox title="Shopify Brand Growth — comparison" onClose={() => setCompare(false)}><Comparison {...reference.beforeAfter} /></Lightbox>}</div>;
}

function AdsMetrics({ metrics }: { metrics?: typeof projects[number]['adMetrics'] }) {
  const keys = ['spend', 'reach', 'ctr', 'cpa', 'roas'] as const;
  return <div className="ad-metrics" aria-label="Campaign reporting">{keys.map(key => <div key={key}><span className="micro">{key}</span><strong>{metrics?.[key] ? <MetricValue value={metrics[key]} /> : '—'}</strong></div>)}</div>;
}

export function Work() {
  const [params, setParams] = useSearchParams();
  const service = services.find(item => item.id === params.get('service'))?.id;
  const query = params.get('q') ?? '';
  const needle = query.trim().toLowerCase();
  const filtered = projects.filter(project => (!service || project.service.includes(service)) && [project.title, project.shortDescription, project.industry, ...projectFilters(project), ...project.role].some(value => value.toLowerCase().includes(needle)));
  const quick = portfolioItems.filter(item => (!service || item.space === service) && [item.title, item.caption ?? '', item.platform ?? '', ...item.tools].some(value => value.toLowerCase().includes(needle)));
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: key === 'q', preventScrollReset: true });
  }
  return <><PageIntro label="The work / Index" title="Selected work" description="Explore campaigns, edits, social growth and paid social creative. Pick a discipline or search by project." /><section className="work-section pattern"><div className="wrap section-pad">
    <div className="work-toolbar"><div className="filters" aria-label="Filter by service"><button aria-pressed={!service} className={!service ? 'selected' : ''} onClick={() => update('service', '')}>All</button>{services.map(item => <button style={accent(item.color)} key={item.id} className={service === item.id ? 'selected' : ''} aria-pressed={service === item.id} onClick={() => update('service', item.id)}>{item.short}</button>)}</div><label className="work-search"><Search size={17} /><span className="sr-only">Search projects</span><input type="search" value={query} onChange={event => update('q', event.target.value)} placeholder="Search projects" /></label></div>
    {filtered.length || quick.length ? <div className="work-grid">{filtered.map((project, index) => <WorkCard project={project} order={index} key={project.slug} />)}{quick.map(item => <article className="work-card" key={item.id}><MediaButton media={item.type === 'image' ? { type: 'image', src: item.src, alt: item.title } : { type: 'video', src: item.src, alt: item.title }} /><div className="work-card-info"><h3>{item.title}</h3><ServiceTags ids={[item.space]} /><ToolChips items={item.tools} /></div></article>)}</div> : <div className="coming-soon" role="status"><h2>No matching work.</h2><p>Try another search or browse all the projects.</p><Link className="text-link" to="/work">Reset filters <ArrowRight size={16} /></Link></div>}
  </div></section><ContactCTA /></>;
}

export function ProjectPage() {
  const { slug } = useParams();
  const [compare, setCompare] = useState(false);
  const [copied, setCopied] = useState('');
  const index = projects.findIndex(project => project.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;
  const dominant = services.find(service => service.id === project.service[0]);
  const next = projects.find(item => item.slug === project.nextProject) ?? projects[(index + 1) % projects.length];
  const shareUrl = `${window.location.origin}/work/${project.slug}`;
  async function copyLink() {
    try { await navigator.clipboard.writeText(shareUrl); setCopied('Link copied'); }
    catch { setCopied('Copy the link from your address bar.'); }
  }
  return <><PageIntro label={`Case study / ${project.industry}`} title={project.title} description={project.shortDescription} color={dominant?.color} className="project-intro"><ServiceTags ids={project.service} /></PageIntro>
    <div className={`project-hero ${project.coverVideo?.vertical ? 'project-hero-vertical' : ''}`} style={{ backgroundImage: `url(${project.thumbnail})` }}><MediaButton media={project.heroMedia} eager /></div>
    <section className="project-detail pattern"><div className="wrap section-pad"><div className="metadata"><div><span className="micro">Industry</span><strong>{project.industry}</strong></div><div><span className="micro">Role</span><strong>{project.role.join(' / ')}</strong></div>{project.client && <div><span className="micro">Client</span><strong>{project.client}</strong></div>}{project.year && <div><span className="micro">Year</span><strong>{project.year}</strong></div>}{project.platform && <div><span className="micro">Platform</span><strong>{project.platform}</strong></div>}</div>
      <div className="case-body"><div data-reveal><Eyebrow>01 / Context</Eyebrow><h2>The challenge<span>.</span></h2><p>{project.challenge}</p></div><div data-reveal><Eyebrow>02 / Approach</Eyebrow><h2>The strategy<span>.</span></h2><ul>{project.strategy.map(item => <li key={item}>{item}</li>)}</ul></div><div data-reveal><Eyebrow>03 / The work</Eyebrow><h2>Results &amp; delivery<span>.</span></h2><ul>{project.results.map(item => <li key={item}>{item}</li>)}</ul></div></div>
      {project.metrics.length > 0 && <div className="case-metrics" data-reveal>{project.metrics.map(metric => <div key={metric.label}><strong><MetricValue value={metric.value} /></strong><span>{metric.label}</span></div>)}</div>}
      {project.adMetrics && <AdsMetrics metrics={project.adMetrics} />}
      {project.tools && <ToolChips items={project.tools} />}
      <div className="case-gallery"><Eyebrow>Project media</Eyebrow><h2 className="section-title">A closer look<span>.</span></h2><div className="gallery-grid">{project.gallery.map((media, index) => <MediaButton key={`${media.alt}-${index}`} media={media} />)}</div>
        {project.beforeAfter && <button className="magnetic outline" onClick={() => setCompare(true)}>Open before / after <ArrowUpRight size={17} /></button>}{project.liveLink && <Magnetic href={project.liveLink}>See live project</Magnetic>}
      </div>
      <div className="share-row"><Link className="text-link" to="/work"><ArrowLeft size={17} /> All work</Link><div><button type="button" className="text-link" onClick={copyLink}><Link2 size={17} /> Copy link</button><a className="text-link" href={`mailto:?subject=${encodeURIComponent(project.title)}&body=${encodeURIComponent(shareUrl)}`}><Mail size={17} /> Email</a><a className="text-link" href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`} {...external}><MessageCircle size={17} /> Share</a><span role="status">{copied}</span></div></div>
    </div></section>
    <Link className="next-project pattern" to={`/work/${next.slug}`}><span className="wrap"><span><span className="micro">Up next</span><strong>{next.title}<span>.</span></strong></span><ArrowUpRight /></span></Link>
    {compare && project.beforeAfter && <Lightbox title={`${project.title} — comparison`} onClose={() => setCompare(false)}><Comparison {...project.beforeAfter} /></Lightbox>}
  </>;
}

export function Services() {
  return <><PageIntro label="The offer" title="Four ways to work together" description="AI video, editing, social media and Meta ads, with a clear scope for each." /><div className="service-details pattern"><div className="wrap"><div className="anchor-menu">{services.map(service => <Link to={`/services#${service.id}`} key={service.id} style={accent(service.color)}><span />{service.title}<ArrowUpRight size={16} /></Link>)}</div>{services.map((service, index) => <section data-reveal className="service-detail" id={service.id} key={service.id} style={accent(service.color)}><div><Eyebrow>Service {pad(index + 1)}</Eyebrow><h2>{service.title}<span>.</span></h2><p>{service.promise}</p><div className="button-row"><Magnetic to={`/contact?service=${service.id}`}>Start a project</Magnetic><Link className="text-link" to={servicePath(service.id)}>See portfolio <ArrowUpRight size={16} /></Link></div></div><div className="service-points"><div><h3>What’s included</h3><ul>{service.includes.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul></div><div><h3>Who it’s for</h3><p>{service.audience}</p><h3>How it works</h3><p>{service.approach}</p><h3>What you get</h3><p>{service.deliverables}</p></div><ToolChips items={service.tools} /></div></section>)}</div></div><ContactCTA /></>;
}

export function About() {
  const active = socials.filter(social => social.url);
  return <><PageIntro label="About the creative" title="Johnson Sunday" description="AI Video Creator, AI Video Editor, Social Media Manager and Meta Ads Specialist." /><section className="about-bio pattern"><div className="wrap section-pad bio-grid"><div className="bio-image"><img src="/img/johnson-sunday.webp" alt="Johnson Sunday in a plum suit" width="465" height="559" /><span className="micro">Johnson Sunday / Creative portfolio</span></div><div><Eyebrow>A little about me</Eyebrow><h2>{tagline}</h2><p>{subline}</p><p>I combine creative storytelling and AI-assisted production with a feel for how people watch, share and buy. I work with brands, founders and agencies, and I’m open to conversations with teams hiring for these disciplines.</p>{cvUrl ? <a className="magnetic" href={cvUrl} download>Download my CV <Download size={17} /></a> : <Magnetic href={`${contact.email}?subject=CV%20request`}>Request my CV</Magnetic>}{active.length > 0 && <div className="mini-links">{active.map(social => <a href={social.url} key={social.label} {...external}>{social.label}<ArrowUpRight size={16} /></a>)}</div>}</div></div></section>
    <section className="timeline-section pattern" id="experience"><div className="wrap section-pad"><Eyebrow>Experience</Eyebrow><h2 className="section-title">5+ years<span>.</span></h2><ol className="timeline">{experience.length ? experience.map(item => <li key={`${item.role}-${item.dates}`} data-reveal><span className="micro">{item.dates}</span><h3>{item.role} / {item.company}</h3><p>{item.achievement}</p></li>) : <li data-reveal><span className="micro">Experience overview</span><h3>Creative work across four disciplines</h3><p>Explore the portfolio for examples of AI video, editing, social media management and Meta ad creative. For a detailed role-by-role history, request my CV.</p></li>}</ol><SpaceLinks /></div></section><Process /><ToolMarquee /><ContactCTA /></>;
}

export function Contact() {
  const [params] = useSearchParams();
  const [chosen, setChosen] = useState<string[]>(() => services.filter(service => service.id === params.get('service')).map(service => service.id));
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chosen.length) { setError('Choose at least one service.'); setStatus('error'); return; }
    const form = new FormData(event.currentTarget);
    const body = new URLSearchParams();
    form.forEach((value, name) => body.set(name, String(value)));
    body.set('services', services.filter(service => chosen.includes(service.id)).map(service => service.title).join(', '));
    setStatus('sending');
    setError('');
    try {
      const result = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      if (!result.ok) throw new Error('Form submission failed');
      setStatus('success');
    } catch {
      setStatus('error');
      setError('Your message didn’t go through. Try again, or reach me by email or WhatsApp.');
    }
  }
  return <><PageIntro label="Available for select brands" title="Start a project" description="Tell me what you’re making and who it’s for. I’ll help you figure out the next step." /><section className="contact-page pattern"><div className="wrap section-pad contact-grid"><div><Eyebrow>Get in touch</Eyebrow><h2>Prefer a direct hello<span>?</span></h2><div className="direct-links"><a href={whatsappProject} {...external}><MessageCircle size={21} /><span><small>WhatsApp</small>{contact.phoneLabel}</span><ArrowUpRight size={18} /></a><a href={contact.email}><Mail size={21} /><span><small>Email</small>{contact.emailLabel}</span><ArrowUpRight size={18} /></a><a href={contact.phone}><Phone size={21} /><span><small>Call</small>{contact.phoneLabel}</span><ArrowUpRight size={18} /></a></div></div>
    {status === 'success' ? <div className="form-success" role="status"><Check size={35} /><h2>Message sent<span>.</span></h2><p>Thanks for sharing your brief. I’ll be in touch.</p><button className="text-link" onClick={() => setStatus('idle')}>Send another message <ArrowRight size={17} /></button></div> : <form className="contact-form" method="post" name="project-enquiry" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit}>
      <input type="hidden" name="form-name" value="project-enquiry" /><p hidden><label>Leave blank<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <div className="form-pair"><label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Email<input type="email" name="email" autoComplete="email" placeholder="Your email" required /></label></div>
      <label>Brand or company<input name="company" autoComplete="organization" placeholder="Brand or company name" /></label>
      <fieldset><legend>What do you need?</legend><div className="choice-grid">{services.map(service => <label key={service.id}><input type="checkbox" checked={chosen.includes(service.id)} onChange={() => setChosen(current => current.includes(service.id) ? current.filter(id => id !== service.id) : [...current, service.id])} /><span>{service.title}</span></label>)}</div></fieldset>
      {chosen.includes('meta-ads') && <label>Monthly ad budget<select name="budget" defaultValue=""><option value="">Select a range</option><option>Not yet set</option><option>Under USD 500</option><option>USD 500–1,999</option><option>USD 2,000–4,999</option><option>USD 5,000+</option></select></label>}
      <label>Tell me about the project<textarea name="message" rows={5} placeholder="What are you working on?" required /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="magnetic" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send my brief'} <Send size={16} /></button>
    </form>}
  </div></section></>;
}

export function NotFound() {
  return <section className="not-found pattern"><div className="wrap"><Eyebrow>404 / Off the timeline</Eyebrow><h1>Missing frame<span>.</span></h1><p>That page isn’t in the edit. There’s plenty more to watch.</p><Magnetic to="/">Back to home</Magnetic><Figure kind="play" className="not-found-figure" /><Clapperboard className="not-found-outline" aria-hidden="true" /></div></section>;
}
