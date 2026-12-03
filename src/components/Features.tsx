import { useEffect, useRef } from 'react';
import {
  BookOpen,
  Bookmark,
  BookmarkCheck,
  HeartHandshake,
  Sunrise,
  WifiOff,
  Bell,
  CalendarDays,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { FEATURES } from '../data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  Sunrise,
  HeartHandshake,
  Bookmark,
  BookmarkCheck,
  WifiOff,
  Bell,
  CalendarDays,
};

export default function Features() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current!.querySelectorAll('.feature-card'),
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: gridRef.current, start: 'top 80%' } },
      );
    }, gridRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="fonctionnalites" className="bg-spiritual-50 dark:bg-spiritual-950 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Fonctionnalités"
            title="Tout ce qu'il faut pour grandir dans la foi"
            subtitle="Un compagnon spirituel complet, pensé pour être simple, apaisant et toujours à portée de main."
          />
        </Reveal>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[feature.icon] ?? BookOpen;
            return (
              <Reveal key={feature.title} delay={i * 80}>
                <div className="card-base p-7 feature-card group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gold-100 dark:bg-gold-900/30 border border-gold-300 dark:border-gold-700/50 text-gold-600 dark:text-gold-400 mb-5 transition-all duration-300 group-hover:bg-gold-200 dark:group-hover:bg-gold-800/50 group-hover:scale-110">
                    <Icon className="w-6 h-6 transition-transform group-hover:rotate-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-spiritual-900 dark:text-spiritual-50 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-spiritual-600 dark:text-spiritual-400 leading-relaxed">{feature.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}