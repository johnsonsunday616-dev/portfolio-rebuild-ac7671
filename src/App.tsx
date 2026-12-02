import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { accent, Eyebrow, Logo, Magnetic, pad, SocialLinks, useMedia } from './components/ui';
import Home from './Home';
import { pageMeta, routes, servicePath } from './data/seo';
import { contact, services, whatsappProject } from './data/site';

const pages = () => import('./Pages');
const Portfolio = lazy(() => pages().then(module => ({ default: module.Portfolio })));
const Space = lazy(() => pages().then(module => ({ default: module.Space })));
const Work = lazy(() => pages().then(module => ({ default: module.Work })));
const ProjectPage = lazy(() => pages().then(module => ({ default: module.ProjectPage })));
const About = lazy(() => pages().then(module => ({ default: module.About })));
const Services = lazy(() => pages().then(module => ({ default: module.Services })));
const Contact = lazy(() => pages().then(module => ({ default: module.Contact })));
const NotFound = lazy(() => pages().then(module => ({ default: module.NotFound })));

function Header() {
  const { pathname, hash } = useLocation();
  const [dropdown, setDropdown] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const dropdownToggle = useRef<HTMLButtonElement>(null);
  const onMobile = useMedia('(max-width: 850px)');
  useEffect(() => { setMenu(false); setDropdown(false); setHidden(false); }, [pathname, hash, onMobile]);

  useEffect(() => {
    let last = window.scrollY;
    function scroll() {
      const current = Math.max(window.scrollY, 0);
      setCompact(current > 18);
      if (current < 90 || current < last - 3) setHidden(false);
      if (current > 150 && current > last + 7) setHidden(true);
      last = current;
    }
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, []);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (menu) { setMenu(false); toggle.current?.focus(); }
      if (dropdown) { setDropdown(false); dropdownToggle.current?.focus(); }
    };
    const outside = (event: PointerEvent) => { if (!nav.current?.contains(event.target as Node)) setDropdown(false); };
    document.addEventListener('keydown', press);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', press); document.removeEventListener('pointerdown', outside); };
  }, [menu, dropdown]);

  useEffect(() => {
    if (!menu) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prior; };
  }, [menu]);

  return <header ref={nav} className={`site-header ${compact ? 'compact' : ''} ${hidden && !menu && !dropdown ? 'header-hidden' : ''} ${menu ? 'menu-open' : ''}`} id="top">
    <div className="wrap nav-inner"><Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="portfolio-nav"><button ref={dropdownToggle} type="button" aria-expanded={dropdown} aria-controls="portfolio-dropdown" className={pathname.startsWith('/portfolio') || pathname.startsWith('/work') ? 'current' : ''} onClick={() => setDropdown(!dropdown)}>Portfolio <ChevronDown size={14} /></button>
          {dropdown && <div className="nav-dropdown" id="portfolio-dropdown"><Link to="/portfolio" onClick={() => setDropdown(false)} className="nav-dropdown-all">Portfolio overview <ArrowUpRight size={16} /></Link>{services.map(service => <Link key={service.id} to={servicePath(service.id)} onClick={() => setDropdown(false)} style={accent(service.color)}><i />{service.title}<ArrowUpRight size={15} /></Link>)}<Link to="/work" onClick={() => setDropdown(false)} className="nav-dropdown-all">All work <ArrowUpRight size={16} /></Link></div>}
        </div>
        <NavLink to="/services">Services</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink>
      </nav>
      <Magnetic to="/contact" className="nav-cta">Start a project</Magnetic>
      <button ref={toggle} className="menu-toggle icon-button" type="button" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
    {menu && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile menu" data-lenis-prevent><div className="wrap"><Eyebrow>Explore the site</Eyebrow><Link to="/portfolio" onClick={() => setMenu(false)}>Portfolio<ArrowUpRight /></Link><div className="mobile-spaces">{services.map(service => <Link key={service.id} style={accent(service.color)} to={servicePath(service.id)} onClick={() => setMenu(false)}><span />{service.title}<ArrowUpRight size={15} /></Link>)}</div><Link to="/work" onClick={() => setMenu(false)}>All work<ArrowUpRight /></Link><Link to="/services" onClick={() => setMenu(false)}>Services<ArrowUpRight /></Link><Link to="/about" onClick={() => setMenu(false)}>About<ArrowUpRight /></Link><Link to="/contact" onClick={() => setMenu(false)}>Contact<ArrowUpRight /></Link><Magnetic to="/contact" onClick={() => setMenu(false)}>Start a project</Magnetic></div></nav>}
  </header>;
}

function Footer() {
  const location = useLocation();
  return <footer className="site-footer pattern"><div className="wrap"><div className="footer-main"><div><Logo /><p>AI video, edits, social media, and Meta ads.</p><SocialLinks contacts /></div><div><span className="micro">Portfolio spaces</span>{services.map(service => <Link key={service.id} to={servicePath(service.id)}>{service.title}</Link>)}</div><div><span className="micro">Get in touch</span><a href={whatsappProject} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={13} /></a><a href={contact.email}>{contact.emailLabel}</a><a href={contact.phone}>{contact.phoneLabel}</a></div><div><span className="micro">Explore</span><Link to="/work">All work</Link><Link to="/services">Services</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div></div><div className="footer-bottom"><span>© 2026 Johnson Sunday</span><Link to={`${location.pathname}${location.search}#top`} onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>Back to top <ArrowUp size={18} /></Link></div></div></footer>;
}

function Preloader() {
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  const [active, setActive] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('js-intro-seen'));
  const [leaving, setLeaving] = useState(false);
  const count = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!active || reduce) return;
    sessionStorage.setItem('js-intro-seen', 'true');
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 620);
      if (count.current) count.current.textContent = `${pad(Math.round(progress * 100))}%`;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const leave = window.setTimeout(() => setLeaving(true), 665);
    const finish = window.setTimeout(() => setActive(false), 1050);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(leave); window.clearTimeout(finish); };
  }, [active, reduce]);
  return active && !reduce ? <div className={`preloader ${leaving ? 'leaving' : ''}`} aria-hidden="true"><div><span>JOHNSON SUNDAY / PORTFOLIO</span><strong>JS<span>.</span></strong><i ref={count}>00%</i></div></div> : null;
}

function Cursor() {
  const node = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const enabled = useMedia('(pointer: fine) and (min-width: 1000px) and (prefers-reduced-motion: no-preference)');
  useEffect(() => {
    if (!enabled) return;
    const element = node.current;
    function move(event: PointerEvent) {
      if (!element || event.pointerType !== 'mouse') return;
      const hint = (event.target as HTMLElement).closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
      const target = (event.target as HTMLElement).closest('input,textarea,select,dialog');
      element.dataset.active = hint ? 'true' : 'false';
      if (label.current) label.current.textContent = hint ?? '';
      element.style.opacity = target ? '0' : '1';
      element.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    }
    const leave = () => { if (element) element.style.opacity = '0'; };
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, [enabled]);
  return enabled ? <div className="cursor" ref={node} aria-hidden="true"><i /><span ref={label} /></div> : null;
}

function Runtime() {
  const { pathname, hash } = useLocation();
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  const previous = useRef(pathname);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const normalized = pathname.replace(/\/+$/, '') || '/';
    const meta = pageMeta(normalized);
    const valid = routes.some(route => route.path === normalized);
    document.title = meta.title;
    const update = (key: string, value?: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!value) { element?.remove(); return; }
      if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.append(element); }
      element.content = value;
    };
    update('description', meta.description);
    update('og:title', meta.title, true);
    update('og:description', meta.description, true);
    update('og:url', meta.url, true);
    update('og:type', normalized.startsWith('/work/') ? 'article' : 'website', true);
    update('twitter:title', meta.title);
    update('twitter:description', meta.description);
    update('twitter:card', 'summary_large_image');
    update('twitter:image', meta.image);
    update('twitter:image:alt', meta.imageAlt);
    update('robots', valid ? undefined : 'noindex');
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (valid) {
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
      canonical.href = meta.url;
    } else canonical?.remove();
  }, [pathname]);

  useEffect(() => {
    const pathChanged = previous.current !== pathname;
    previous.current = pathname;
    let frame = 0;
    let attempt = 0;
    const scroll = () => {
      const id = hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (id && id !== 'top' && !target && attempt++ < 75) { frame = requestAnimationFrame(scroll); return; }
      if (target && id !== 'top') target.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      if (pathChanged && !hash) document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
    };
    frame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  useEffect(() => {
    function update() { if (progress.current) progress.current.style.transform = `scaleX(${window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)})`; }
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    let disposed = false;
    let dispose: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      void import('lenis').then(({ default: Lenis }) => {
        if (disposed) return;
        const lenis = new Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, duration: .8, prevent: node => node.closest('dialog, .mobile-nav') !== null });
        dispose = () => lenis.destroy();
      });
    }, 480);
    return () => { disposed = true; window.clearTimeout(timer); dispose?.(); };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    let disposed = false;
    let revert: (() => void) | undefined;
    let disconnect: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
        const main = document.getElementById('main');
        if (disposed || !main) return;
        gsap.registerPlugin(ScrollTrigger);
        const seen = new WeakSet<Element>();
        const selectors = '[data-reveal], [data-word-reveal], .spaces, .services-home, .contact-cta';
        const context = gsap.context(() => {});
        const refresh = () => context.add(() => {
          const candidates = [...main.querySelectorAll<HTMLElement>(selectors)].filter(node => !seen.has(node));
          if (!candidates.length) return;
          for (const node of candidates) {
            seen.add(node);
            if (node.hasAttribute('data-word-reveal')) {
              gsap.fromTo(node.children, { opacity: .58 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: node, start: 'top 88%', end: 'center 52%', scrub: true } });
            } else if (node.hasAttribute('data-reveal') && node.getBoundingClientRect().top > window.innerHeight) {
              gsap.from(node, { y: 24, opacity: .55, duration: .65, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 95%', once: true } });
            } else if (node.matches('.spaces, .services-home, .contact-cta')) {
              gsap.fromTo(node, { '--wash': .04 }, { '--wash': .28, ease: 'none', scrollTrigger: { trigger: node, start: 'top bottom', end: 'top 30%', scrub: true } });
            }
          }
          ScrollTrigger.refresh();
        });
        refresh();
        const observer = new MutationObserver(refresh);
        observer.observe(main, { childList: true, subtree: true });
        disconnect = () => observer.disconnect();
        revert = () => context.revert();
      });
    }, 650);
    return () => { disposed = true; window.clearTimeout(timer); disconnect?.(); revert?.(); };
  }, [pathname, reduce]);

  return <div className="scroll-progress" ref={progress} aria-hidden="true" />;
}

function Wipe() {
  const { pathname } = useLocation();
  const first = useRef(pathname);
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  const [changed, setChanged] = useState(false);
  useEffect(() => { if (pathname !== first.current) setChanged(true); }, [pathname]);
  if (reduce || (!changed && pathname === first.current)) return null;
  const color = services.find(service => servicePath(service.id) === pathname)?.color ?? 'violet';
  return <motion.div aria-hidden="true" className="route-wipe" key={pathname} style={accent(color)} initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: .53, ease: [.72, 0, .22, 1] }} />;
}

export function App() {
  const { pathname, search } = useLocation();
  return <><a className="skip-link" href="#main">Skip to content <ArrowDown size={16} /></a><Runtime /><Header /><main id="main" tabIndex={-1}>
    <Suspense fallback={<div className="route-loading pattern" role="status"><Eyebrow>Opening portfolio</Eyebrow></div>}><Routes>
      <Route path="/" element={<Home />} /><Route path="/portfolio" element={<Portfolio />} /><Route path="/portfolio/:space" element={<Space />} />
      <Route path="/work" element={<Work />} /><Route path="/work/:slug" element={<ProjectPage key={pathname} />} /><Route path="/services" element={<Services />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact key={search} />} /><Route path="*" element={<NotFound />} />
    </Routes></Suspense>
  </main><Footer /><Cursor /><Wipe />{pathname === '/' && <Preloader />}</>;
}
