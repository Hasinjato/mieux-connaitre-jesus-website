import { useEffect, useRef } from 'react';
import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { BOOK_COVER_URL, BOOK_PDF_URL, BOOK_SOURCE } from '../data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutBook() {
  const coverRef = useRef<HTMLAnchorElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        coverRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: coverRef.current, start: 'top 85%' } },
      );

      gsap.fromTo(
        contentRef.current?.querySelectorAll('p, h2, .ornament, a'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.2, ease: 'power2.out', scrollTrigger: { trigger: contentRef.current, start: 'top 85%' } },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="livre" className="bg-spiritual-50 dark:bg-spiritual-950 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 md:grid-cols-[0.85fr_1.15fr]">
        <div ref={coverRef}>
          <div className="grid grid-cols-[minmax(130px,0.7fr)_minmax(0,1.3fr)] items-center gap-6 sm:gap-8">
            <a
              href={BOOK_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-xl border border-gold-300/35 bg-white dark:bg-spiritual-900 shadow-xl dark:shadow-spiritual-900/30 transition hover:-translate-y-1 hover:border-gold-400/70"
            >
              <img
                src={BOOK_COVER_URL}
                referrerPolicy="no-referrer"
                alt="Couverture du livre Ouvrez le trésor d'Ellen G. White"
                loading="lazy"
                className="block aspect-[0.66] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-2 bottom-2 rounded-full bg-white/95 dark:bg-spiritual-900/85 px-2 py-1.5 text-center text-[10px] font-medium text-gold-700 dark:text-gold-300 opacity-0 backdrop-blur transition group-hover:opacity-100">
                Ouvrir le PDF
              </span>
            </a>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
                La source du contenu
              </p>
              <h2 className="font-display text-4xl font-semibold leading-tight text-spiritual-900 dark:text-spiritual-50 md:text-5xl">
                « Ouvrez le trésor »
              </h2>
              <div className="ornament my-5 text-sm text-gold-500">
                <BookOpen className="inline-block h-4 w-4" />
              </div>
              <p className="leading-relaxed text-spiritual-600 dark:text-spiritual-400">
                Le livre de dévotion d'Ellen G. White qui nourrit les 365 méditations de
                l'application, aussi connu sous le titre anglais{' '}
                <em className="text-spiritual-700 dark:text-spiritual-300">That I May Know Him</em>.
              </p>
            </div>
          </div>
        </div>

        <div ref={contentRef}>
          <p className="leading-relaxed text-spiritual-600 dark:text-spiritual-400">
            Chaque lecture, du 1<sup>er</sup> janvier au 31 décembre, comprend la date, un titre,
            un verset biblique avec sa référence et le texte complet de la méditation. Le tout
            dans une interface française, apaisante et lisible, en mode clair comme sombre.
          </p>
          <p className="mt-4 text-sm italic text-spiritual-500 dark:text-spiritual-400">{BOOK_SOURCE}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={BOOK_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <FileText className="h-4 w-4" />
              Lire le PDF original
            </a>
            <a
              href="https://egwwritings.org/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Découvrir la source
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}