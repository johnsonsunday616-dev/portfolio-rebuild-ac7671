import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Clapperboard, Heart, MessageCircle, Play, Smartphone, Sparkles } from 'lucide-react';
import { useMedia } from './ui';

const Scene = lazy(() => import('./Scene'));
export type FigureKind = 'play' | 'heart' | 'chat' | 'clap' | 'phone' | 'spark';
const icons = { play: Play, heart: Heart, chat: MessageCircle, clap: Clapperboard, phone: Smartphone, spark: Sparkles };

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function Figure({ kind = 'play', className = '' }: { kind?: FigureKind; className?: string }) {
  const node = useRef<HTMLDivElement>(null);
  const desktop = useMedia('(min-width: 1150px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const Icon = icons[kind];
  useEffect(() => {
    if (!desktop || !node.current || (navigator.hardwareConcurrency || 4) < 4) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      window.clearTimeout(timer);
      if (entry.isIntersecting) timer = window.setTimeout(() => setReady(true), 950);
    });
    observer.observe(node.current);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [desktop]);
  const fallback = <span className="figure-fallback"><Icon size="47%" strokeWidth={1.7} /></span>;
  return <div ref={node} className={`figure ${className}`} aria-hidden="true">{desktop && ready && visible ? <SceneBoundary fallback={fallback}><Suspense fallback={fallback}><Scene kind={kind} /></Suspense></SceneBoundary> : fallback}</div>;
}
