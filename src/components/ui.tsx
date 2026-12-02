import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, Clapperboard, Instagram, Linkedin, Mail, MessageCircle, Phone, Sparkles, TrendingUp, Users, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact, figures, process, services, socials, tools, whatsappProject, type Tool } from '../data/site';
import { servicePath } from '../data/seo';

export const pad = (value: number) => String(value).padStart(2, '0');
export const accent = (color: string) => ({ '--accent': `var(--${color})` }) as CSSProperties;
export const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export function Magnetic({ children, to, href, className = '', arrow = true, onClick }: { children: ReactNode; to?: string; href?: string; className?: string; arrow?: boolean; onClick?: () => void }) {
  function pull(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${(event.clientX - rect.left - rect.width / 2) * .13}px`);
    event.currentTarget.style.setProperty('--my', `${(event.clientY - rect.top - rect.height / 2) * .18}px`);
  }
  const reset = (event: PointerEvent<HTMLElement>) => { event.currentTarget.style.removeProperty('--mx'); event.currentTarget.style.removeProperty('--my'); };
  const content = <>{children}{arrow && <ArrowUpRight size={17} aria-hidden="true" />}</>;
  const props = { className: `magnetic ${className}`, onPointerMove: pull, onPointerLeave: reset, onClick };
  return to ? <Link to={to} {...props}>{content}</Link> : <a href={href} {...(href?.startsWith('https:') ? external : {})} {...props}>{content}</a>;
}

export function Logo() {
  return <Link to="/" className="logo" aria-label="Johnson Sunday — Home"><span className="logo-mark">JS<span>.</span></span><span className="logo-name">JOHNSON<br />SUNDAY<span>.</span></span></Link>;
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}><span className="eyebrow-dot" />{children}</p>;
}

export function ToolChips({ items }: { items: Tool[] }) {
  return <div className="tool-chips">{items.map(tool => <a key={tool} href={tools[tool]} {...external}>{tool}<ArrowUpRight size={12} /></a>)}</div>;
}

export function SocialLinks({ contacts = false }: { contacts?: boolean }) {
  const icons = { Instagram, LinkedIn: Linkedin, YouTube: Youtube };
  const active = socials.filter(social => social.url);
  return <div className="social-links" aria-label={contacts ? 'Social and contact links' : 'Social profile links'}>
    {active.map(social => {
      const Icon = icons[social.label as keyof typeof icons] ?? ArrowUpRight;
      return <a href={social.url} key={social.label} aria-label={social.label} {...external}><Icon size={17} /></a>;
    })}
    {contacts && <><a href={whatsappProject} {...external} aria-label="WhatsApp"><MessageCircle size={17} /></a><a href={contact.email} aria-label="Email"><Mail size={17} /></a><a href={contact.phone} aria-label="Call"><Phone size={16} /></a></>}
  </div>;
}

export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const element = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !element.current) return;
    let frame = 0;
    const node = element.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1100, 1);
        node.textContent = `${Math.round(value * (1 - Math.pow(1 - progress, 3))).toLocaleString('en-US')}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .35 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, suffix]);
  const label = `${value.toLocaleString('en-US')}${suffix}`;
  return <><span className="sr-only">{label}</span><span ref={element} aria-hidden="true">{label}</span></>;
}

export function MetricValue({ value }: { value: string }) {
  const numeric = /^([\d,]+)(\+?)$/.exec(value);
  return numeric ? <Counter value={Number(numeric[1].replaceAll(',', ''))} suffix={numeric[2]} /> : <>{value}</>;
}

export function Stats() {
  const icons = { spark: Sparkles, users: Users, video: Clapperboard, trend: TrendingUp };
  return <section className="stats pattern" aria-label="Experience in numbers"><div className="wrap stats-inner">
    {figures.map(figure => { const Icon = icons[figure.icon]; return <div className="stat" key={figure.label}><Icon size={21} strokeWidth={1.5} /><strong><Counter value={figure.value} suffix="+" /></strong><span>{figure.label}</span></div>; })}
  </div></section>;
}

export function Process() {
  return <section className="process pattern"><div className="wrap section-pad">
    <Eyebrow>From idea to impact</Eyebrow><h2 className="section-title">How I work<span>.</span></h2>
    <ol className="process-grid">{process.map((step, index) => <li key={step.title} data-reveal><span className="step-index">{pad(index + 1)}</span><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol>
  </div></section>;
}

export function ToolMarquee() {
  const [paused, setPaused] = useState(false);
  const all = Object.keys(tools) as Tool[];
  return <section className={`tool-section pattern ${paused ? 'marquee-paused' : ''}`}><div className="wrap tool-heading"><Eyebrow>Tools &amp; technology</Eyebrow><h2 className="section-title">My creative stack<span>.</span></h2></div>
    {[all.slice(0, 8), all.slice(8)].map((row, index) => <div className={`tool-track row-${index}`} key={index}><div>
      <ToolChips items={row} /><div aria-hidden="true" inert><ToolChips items={row} /></div>
    </div></div>)}
    <div className="wrap"><button className="text-link marquee-toggle" onClick={() => setPaused(!paused)}>{paused ? 'Play tool marquee' : 'Pause tool marquee'}<AudioLines size={17} /></button></div>
  </section>;
}

export function ContactCTA() {
  return <section className="contact-cta pattern" id="contact"><div className="wrap section-pad"><Eyebrow>Let’s talk</Eyebrow><h2>Let’s build something<br />that gets attention<span>.</span></h2>
    <div className="button-row"><Magnetic href={whatsappProject}>WhatsApp</Magnetic><Magnetic href={contact.email} className="secondary">Email</Magnetic><Magnetic href={contact.phone} className="secondary">Call</Magnetic><Link className="text-link" to="/contact">Send a brief <ArrowRight size={18} /></Link></div>
    <ArrowDownRight className="cta-deco" aria-hidden="true" />
  </div></section>;
}

export function ServiceTags({ ids }: { ids: typeof services[number]['id'][] }) {
  return <div className="service-tags">{services.filter(service => ids.includes(service.id)).map(service => <Link key={service.id} style={accent(service.color)} to={`/work?service=${service.id}`}>{service.short}</Link>)}</div>;
}

export function SpaceLinks({ current }: { current?: string }) {
  return <div className="space-links">{services.filter(service => service.id !== current).map(service => <Link key={service.id} to={servicePath(service.id)} style={accent(service.color)}><span className="eyebrow-dot" />{service.title}<ArrowUpRight size={18} /></Link>)}</div>;
}

export function PageIntro({ label, title, description, children, className = '', color }: { label: string; title: string; description: string; children?: ReactNode; className?: string; color?: string }) {
  return <section className={`page-intro pattern ${className}`} style={color ? accent(color) : undefined}><div className="wrap"><Eyebrow>{label}</Eyebrow><h1>{title}<span>.</span></h1><p className="page-lead">{description}</p>{children}</div><ArrowDown className="page-marker" aria-hidden="true" /></section>;
}
