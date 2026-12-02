import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Captions, Command, Crosshair, Facebook, Film, Heart, Instagram, Linkedin, MessageCircle, MousePointer2, Music2, Pause, Play, Plus, ScanLine, Sparkles, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { brandTypes, services, tagline } from '../data/site';
import { servicePath } from '../data/seo';
import { Figure, type FigureKind } from './Figures';
import { Preview } from './Media';
import { accent, Magnetic, pad, SocialLinks, ToolChips, useMedia } from './ui';

const interval = 6000;
const sceneIcons = [Sparkles, Captions, Heart, Crosshair];
const sceneLabels = ['Generation studio', 'Edit suite', 'Social studio', 'Ad creative lab'];
const figureKinds: FigureKind[] = ['play', 'clap', 'heart', 'phone'];

function Prompt() {
  return <div className="prompt-text"><span>Create a 15s UGC product ad...</span><i /></div>;
}

function HeroScene({ index }: { index: number }) {
  const service = services[index];
  const project = projects.find(entry => entry.slug === service.feature)!;
  const Icon = sceneIcons[index];
  return <div className={`scene scene-${index}`}>
    <div className="scene-window">
      <div className="scene-top"><span><Icon size={13} /> {sceneLabels[index]}</span><span className="window-dots"><i /><i /><i /></span></div>
      {index === 0 && <><div className="scene-prompt"><span className="prompt-label"><Command size={11} /> INPUT PROMPT</span><Prompt /></div><div className="scene-output"><span><ScanLine size={12} /> GENERATING VIDEO</span><div><i /></div></div></>}
      {index === 1 && <div className="scene-timeline"><span className="prompt-label"><Film size={12} /> VIDEO TIMELINE</span><div className="clip-track"><i /><i /><i /></div><div className="audio-track"><AudioLines size={16} /><span>Voiceover</span></div><i className="playhead" /></div>}
      {index === 2 && <div className="scene-calendar"><span className="prompt-label"><Plus size={12} /> CONTENT CALENDAR</span><div>{Array.from({ length: 15 }, (_, index) => <i style={{ '--order': index } as CSSProperties} key={index} />)}</div></div>}
      {index === 3 && <div className="scene-chart"><span className="prompt-label"><Crosshair size={12} /> SAMPLE CHART</span><svg viewBox="0 0 180 58" aria-hidden="true"><path d="M2 54 24 46 44 49 65 32 86 39 106 24 126 28 151 13 177 4" /></svg></div>}
    </div>
    <Link className="scene-media" to={`/work/${project.slug}`} aria-label={`View ${project.title}`} data-cursor={project.coverVideo ? 'Play' : 'View'}>
      {index === 2 ? <span className="scene-feed" aria-hidden="true"><img src={project.thumbnail} alt="" width="160" height="190" /><img src="/work/shopify-brand-growth/cover.webp" alt="" width="160" height="190" /><img src="/work/better-content-growth/cover.webp" alt="" width="160" height="190" /></span> : <Preview poster={project.thumbnail} video={index === 1 ? project.coverVideo : undefined} alt="" eager />}
      <div className="scene-media-top"><span className="eye" /> {index === 0 ? 'AI OUTPUT' : index === 1 ? 'EDIT PREVIEW' : index === 2 ? 'FEED PREVIEW' : 'AD PREVIEW'}</div>
      {index <= 1 && <span className="scene-play"><Play size={17} fill="currentColor" /></span>}
      {index === 1 && <span className="scene-caption"><b>Ready</b> <b>to</b> <b>watch.</b></span>}
      {index === 2 && <span className="scene-engage"><Heart size={12} /> New follower <MessageCircle size={12} /></span>}
      {index === 3 && <span className="scene-ad-action">Learn more <MousePointer2 size={16} /></span>}
    </Link>
    {index === 0 && <div className="scene-tools"><ToolChips items={service.tools} /></div>}
    {index === 2 && <div className="scene-orbit" aria-hidden="true"><Instagram /><Music2 /><Youtube /><Linkedin /><Facebook /></div>}
  </div>;
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(!document.hidden);
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  const hero = useRef<HTMLElement>(null);
  const fill = useRef<HTMLElement>(null);
  const elapsed = useRef(0);
  const startPointer = useRef<{ x: number; y: number } | null>(null);
  const service = services[index];
  const stopped = paused || hovered || focused || touching || reduce || !visible || !tabVisible;

  function go(next: number) {
    elapsed.current = 0;
    setProgress(value => value + 1);
    if (fill.current) fill.current.style.transform = 'scaleX(0)';
    setIndex((next + services.length) % services.length);
  }

  useEffect(() => {
    if (!hero.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 });
    observer.observe(hero.current);
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);

  useEffect(() => {
    if (stopped) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += Math.min(now - last, 50);
      last = now;
      if (fill.current) fill.current.style.transform = `scaleX(${Math.min(elapsed.current / interval, 1)})`;
      if (elapsed.current >= interval) { go(index + 1); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [stopped, index, progress]);

  function pointerMove(event: PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    event.currentTarget.style.setProperty('--px', `${x * 22}px`);
    event.currentTarget.style.setProperty('--py', `${y * 16}px`);
  }

  function finishDrag(event: PointerEvent<HTMLElement>) {
    if (startPointer.current) {
      const delta = event.clientX - startPointer.current.x;
      if (Math.abs(delta) > 54 && Math.abs(delta) > Math.abs(event.clientY - startPointer.current.y) * 1.4) go(index + (delta < 0 ? 1 : -1));
    }
    startPointer.current = null;
    setTouching(false);
  }

  return <>
    <section ref={hero} className={`hero hero-${index} ${paused ? 'hero-paused' : ''}`} style={accent(service.color)} aria-roledescription="carousel" aria-label="Johnson Sunday’s services"
      onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); go(index + (event.key === 'ArrowRight' ? 1 : -1)); } }}
      onMouseEnter={() => setHovered(window.matchMedia('(hover: hover)').matches)} onMouseLeave={() => { setHovered(false); hero.current?.style.removeProperty('--px'); hero.current?.style.removeProperty('--py'); setTouching(false); startPointer.current = null; }}
      onFocus={event => { if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) setFocused(true); }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerMove={pointerMove} onPointerDown={event => { if ((event.target as HTMLElement).closest('a,button')) return; startPointer.current = { x: event.clientX, y: event.clientY }; setTouching(true); if (event.pointerType === 'mouse') event.currentTarget.setPointerCapture(event.pointerId); }}
      onPointerUp={finishDrag} onPointerCancel={() => { startPointer.current = null; setTouching(false); }}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-orbs" aria-hidden="true"><i /><i /><i /></div>
      <div className="work-collage" aria-hidden="true"><img src="/work/brand-campaign-design/cover.webp" alt="" width="380" height="297"/><img src="/work/ai-product-advertisement/cover.webp" alt="" width="720" height="1280"/><img src="/work/ai-product-marketing/cover.webp" alt="" width="1254" height="720"/></div>
      <div className="wrap hero-wrap">
        <div className="hero-main">
          <div className="hero-copy">
            <span className="availability"><i />Available for select brands</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={service.id} className="slide-copy" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0, y: -9 }} transition={{ duration: .22 }}>
                <div className="hero-kicker"><span /> SERVICE {pad(index + 1)} <span className="kicker-rule" /></div>
                <h1 className="hero-title" aria-label={service.title}>{service.heading.map((line, lineIndex) => <span className="title-mask" key={line}><motion.span initial={reduce ? false : { y: '102%' }} animate={{ y: 0 }} transition={{ duration: .55, delay: lineIndex * .075, ease: [.22, 1, .36, 1] }}>{line}</motion.span></span>)}</h1>
                <p className="hero-promise">{service.promise}</p>
                <Link className="hero-service-link" to={servicePath(service.id)}>Explore {service.short} <ArrowUpRight size={15} /></Link>
              </motion.div>
            </AnimatePresence>
            <div className="button-row hero-buttons"><Magnetic to="/portfolio">View my portfolio</Magnetic><Magnetic to="/contact" className="secondary">Start a project</Magnetic></div>
          </div>
          <div className="hero-art" aria-label="Portrait of Johnson Sunday and selected work preview">
            <div className="art-index" aria-hidden="true">{pad(index + 1)}</div>
            <div className="art-grid" aria-hidden="true"><span /><span /></div>
            <div className="art-caption" aria-hidden="true"><span>FIG. {pad(index + 1)}</span><span>JOHNSON SUNDAY / CREATIVE STUDIO</span></div>
            <div className="portrait-halo" aria-hidden="true" />
            <img className="hero-portrait" src="/img/portrait-cutout.webp" alt="Johnson Sunday" width="465" height="559" fetchPriority="high" draggable={false} />
            <div className="portrait-base" aria-hidden="true" />
            <Link to="/about#experience" className="experience-sticker"><Sparkles size={16} /><strong>5+ years</strong><small>EXPERIENCE</small></Link>
            <Link className="figure-link" to={servicePath(service.id)} aria-label={`${service.title} portfolio`}><Figure kind={figureKinds[index]} /></Link>
            <AnimatePresence mode="wait" initial={false}><motion.div key={service.id} className="scene-shell" initial={reduce ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: .42 }}><HeroScene index={index} /></motion.div></AnimatePresence>
            <span className="art-cross" aria-hidden="true">+</span>
          </div>
        </div>
        <div className="hero-footer">
          <a href="#numbers" className="hero-scroll"><ArrowDown size={16} /><span>SCROLL TO EXPLORE</span></a>
          <div className="hero-controls" aria-label="Slideshow controls">
            <span className="sr-only" aria-live={stopped ? 'polite' : 'off'}>{service.title}, slide {index + 1} of {services.length}</span>
            <span className="slide-count"><strong>{pad(index + 1)}</strong><span> / {pad(services.length)}</span></span>
            <div className="progress-tabs">{services.map((item, tab) => <button type="button" key={item.id} aria-label={`Show ${item.title}`} aria-pressed={tab === index} className={tab === index ? 'active' : ''} onClick={() => go(tab)}><span>{tab === index && <i ref={fill} />}</span></button>)}</div>
            <button className="icon-button" type="button" onClick={() => go(index - 1)} aria-label="Previous slide"><ArrowLeft size={17} /></button>
            <button className="icon-button" type="button" onClick={() => go(index + 1)} aria-label="Next slide"><ArrowRight size={17} /></button>
            {!reduce && <button className="icon-button pause-button" type="button" onClick={() => { setPaused(!paused); if (paused) { setFocused(false); setHovered(false); } }} aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
          </div>
          <SocialLinks contacts />
        </div>
      </div>
    </section>
    <div className="brand-strip" aria-label={`Industries: ${brandTypes.join(', ')}`}><span className="brand-strip-label">BUILT FOR <ArrowRight size={14} /></span><div className="brand-marquee" aria-hidden="true">{[0, 1].map(copy => <div key={copy}>{brandTypes.map(type => <span key={type}><Sparkles size={13} />{type}</span>)}</div>)}</div><span className="sr-only">{tagline}</span></div>
  </>;
}
