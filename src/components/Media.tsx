import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeftRight, ArrowUpRight, Captions, Expand, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Media, Project, VideoSource } from '../data/projects';
import { external, pad, ServiceTags, ToolChips, useMedia } from './ui';

const visiblePreviews = new Set<HTMLVideoElement>();
const activePreviews = new Set<HTMLVideoElement>();

function syncPreviews() {
  const paused = document.hidden || document.querySelector('dialog[open]') !== null;
  for (const video of activePreviews) {
    if (visiblePreviews.has(video) && !paused) continue;
    video.pause();
    activePreviews.delete(video);
  }
  if (paused) return;
  for (const video of visiblePreviews) {
    if (activePreviews.size >= 3) break;
    if (activePreviews.has(video)) continue;
    activePreviews.add(video);
    if (!video.getAttribute('src')) video.src = video.dataset.src!;
    void video.play().catch(() => {});
  }
}

export function Preview({ poster, video, alt, eager = false }: { poster: string; video?: VideoSource; alt: string; eager?: boolean }) {
  const element = useRef<HTMLVideoElement>(null);
  const autoplay = useMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
  useEffect(() => {
    const node = element.current;
    if (!node || !autoplay) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) visiblePreviews.add(node);
      else visiblePreviews.delete(node);
      syncPreviews();
    }, { threshold: .45 });
    observer.observe(node);
    const onVisibility = () => syncPreviews();
    document.addEventListener('visibilitychange', onVisibility);
    return () => { observer.disconnect(); visiblePreviews.delete(node); syncPreviews(); document.removeEventListener('visibilitychange', onVisibility); };
  }, [autoplay, video]);
  return <span className="preview"><img src={poster} alt={alt} width={720} height={480} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    {video && video.videoType !== 'embed' && autoplay && <video ref={element} data-src={video.src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />}
  </span>;
}

export function Lightbox({ children, title, onClose, vertical = false }: { children: ReactNode; title: string; onClose: () => void; vertical?: boolean }) {
  const element = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = element.current;
    const previous = document.activeElement;
    if (!node) return;
    node.showModal();
    syncPreviews();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { node.close(); syncPreviews(); document.body.style.overflow = oldOverflow; if (previous instanceof HTMLElement) previous.focus({ preventScroll: true }); };
  }, []);
  return <dialog ref={element} aria-label={title} data-lenis-prevent className={`lightbox ${vertical ? 'lightbox-vertical' : ''}`} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="lightbox-inner"><header><span>{title}</span><button className="icon-button" onClick={onClose} aria-label="Close media" autoFocus><X size={23} /></button></header>{children}</div>
  </dialog>;
}

export function MediaContent({ media }: { media: Media }) {
  if (media.type === 'image') return <img className="lightbox-image" src={media.src} alt={media.alt} />;
  const video = media.src;
  if (video.videoType === 'embed') {
    const youtube = video.provider === 'youtube';
    const id = encodeURIComponent(video.id);
    const platform = youtube ? 'YouTube' : 'Vimeo';
    return <><iframe title={media.alt} className="lightbox-video" src={youtube ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /><a className="text-link video-fallback" href={youtube ? `https://www.youtube.com/watch?v=${id}` : `https://vimeo.com/${id}`} {...external}>Watch on {platform}<ArrowUpRight size={16} /></a></>;
  }
  return <FilePlayer video={video} label={media.alt} />;
}

function timeLabel(time: number) {
  const safe = Number.isFinite(time) ? Math.floor(time) : 0;
  return `${Math.floor(safe / 60)}:${pad(safe % 60)}`;
}

function FilePlayer({ video, label }: { video: Exclude<VideoSource, { videoType: 'embed' }>; label: string }) {
  const element = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captioned, setCaptioned] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const [nativeControls, setNativeControls] = useState(false);

  const togglePlay = () => {
    if (!element.current) return;
    if (element.current.paused) void element.current.play().catch(() => setNativeControls(true));
    else element.current.pause();
  };

  const fullscreen = () => {
    if (document.fullscreenElement) { void document.exitFullscreen(); return; }
    if (player.current?.requestFullscreen) void player.current.requestFullscreen().catch(() => setNativeControls(true));
    else setNativeControls(true);
  };

  const captions = () => {
    const track = element.current?.textTracks[0];
    if (track) { track.mode = captioned ? 'disabled' : 'showing'; setCaptioned(!captioned); }
  };

  return <><div ref={player} className="file-player"><video ref={element} className="lightbox-video" src={video.src} poster={video.poster} aria-label={label} controls={nativeControls} autoPlay playsInline preload="metadata" muted={muted} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setError(true)} onDurationChange={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)} onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}>{video.captions && <track kind="captions" srcLang="en" label="English" src={video.captions} />}</video>
    {!nativeControls && !error && <div className="player-controls"><input type="range" min={0} max={duration || 1} step={.01} value={position} aria-label="Playback position" aria-valuetext={`${timeLabel(position)} of ${timeLabel(duration)}`} onChange={event => { if (element.current && duration) { element.current.currentTime = event.target.valueAsNumber; setPosition(event.target.valueAsNumber); } }} /><div><button className="icon-button" type="button" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? <Pause size={17} /> : <Play size={17} />}</button><span>{timeLabel(position)} / {timeLabel(duration)}</span><button className="icon-button" type="button" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX size={17} /> : <Volume2 size={17} />}</button>{video.captions && <button className="icon-button" type="button" aria-label="Captions" aria-pressed={captioned} onClick={captions}><Captions size={17} /></button>}<button className="icon-button" type="button" aria-label="Toggle fullscreen" onClick={fullscreen}><Expand size={17} /></button></div></div>}
    {error && <p role="status">This video couldn’t load. Try opening the original file.</p>}
  </div><a className="text-link video-fallback" href={video.src} {...external}>Open video file<ArrowUpRight size={16} /></a></>;
}

export function MediaButton({ media, className = '', eager = false }: { media: Media; className?: string; eager?: boolean }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className={`media-button ${className}`} onClick={() => setOpen(true)} data-cursor={media.type === 'video' ? 'Play' : 'View'} aria-label={`${media.type === 'video' ? 'Play' : 'Enlarge'} ${media.alt}`}>
      <Preview poster={media.type === 'video' ? media.src.poster : media.src} alt={media.alt} eager={eager} />
      <span className="media-icon">{media.type === 'video' ? <Play fill="currentColor" size={24} /> : <Expand size={22} />}</span>
    </button>
    {open && <Lightbox title={media.alt} onClose={() => setOpen(false)} vertical={media.type === 'video' && media.src.vertical}><MediaContent media={media} /></Lightbox>}
  </>;
}

export function Comparison({ before, after, ratio, label = 'Before and after comparison' }: { before: string; after: string; ratio?: string; label?: string }) {
  const [position, setPosition] = useState(50);
  return <div className="comparison" style={{ '--split': `${position}%`, '--ratio': ratio ?? '4 / 3' } as CSSProperties}>
    <img src={before} width="340" height="680" alt="Before" loading="lazy" /><img src={after} width="340" height="680" alt="After" loading="lazy" />
    <span className="comparison-label before">Before</span><span className="comparison-label after">After</span>
    <span className="comparison-divider" aria-hidden="true"><span><ArrowLeftRight size={20} /></span></span>
    <input type="range" min="0" max="100" value={position} aria-label={label} aria-valuetext={`${position}% before`} onChange={event => setPosition(event.target.valueAsNumber)} />
  </div>;
}

export function WorkCard({ project, order }: { project: Project; order: number }) {
  const [open, setOpen] = useState(false);
  return <article className={`work-card ${project.coverVideo?.vertical ? 'vertical-work' : ''}`} data-reveal>
    <div className="work-visual"><Link to={`/work/${project.slug}`} className="work-image" data-cursor="View" aria-label={`View ${project.title}`}><Preview poster={project.thumbnail} video={project.coverVideo} alt={project.heroMedia.alt} /><span className="work-number">{pad(order + 1)}</span><span className="work-arrow"><ArrowUpRight size={23} /></span></Link>{project.coverVideo && <button type="button" className="work-play" aria-label={`Play ${project.title}`} data-cursor="Play" onClick={() => setOpen(true)}><Play size={19} fill="currentColor" /></button>}</div>
    <div className="work-card-info"><span className="micro">{project.industry}{project.platform ? ` / ${project.platform}` : ''}</span><h3><Link to={`/work/${project.slug}`}>{project.title}</Link></h3><p>{project.shortDescription}</p><ServiceTags ids={project.service} />{project.tools && <ToolChips items={project.tools} />}</div>
    {open && project.coverVideo && <Lightbox title={project.title} onClose={() => setOpen(false)} vertical={project.coverVideo.vertical}><MediaContent media={{ type: 'video', src: project.coverVideo, alt: project.heroMedia.alt }} /></Lightbox>}
  </article>;
}
