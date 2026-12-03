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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[feature.icon] ?? BookOpen;
            return (
              <Reveal key={feature.title} delay={i * 80}>
                <div className="card-base p-7">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gold-100 dark:bg-gold-900/30 border border-gold-300 dark:border-gold-700/50 text-gold-600 dark:text-gold-400 mb-5 transition-colors">
                    <Icon className="w-6 h-6" />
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