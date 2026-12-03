import { useEffect, useRef } from 'react';
import { DOWNLOAD_URL } from '../data';
import { CrossIcon } from './ui';
import { Download } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current?.querySelectorAll('> *:not(style)'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: footerRef.current, start: 'top 90%' } },
      );
    }, footerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[50rem] h-72 bg-gold-500/10 blur-[110px] rounded-full" />
      </div>

      <div ref={footerRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-100 dark:bg-gold-900/30 border border-gold-300 dark:border-gold-700/50 text-gold-600 dark:text-gold-400 mb-6 group">
          <CrossIcon className="w-6 h-6 transition-transform group-hover:rotate-90" />
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-spiritual-900 dark:text-spiritual-50">
          « Cherchez, et vous trouverez »
        </h2>
        <p className="mt-3 text-spiritual-500 dark:text-spiritual-400 italic">Matthieu 7:7</p>

        <a
          href={DOWNLOAD_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold-600 px-8 py-4 font-semibold text-spiritual-950 shadow-xl shadow-gold-500/25 hover:bg-gold-500 transition-colors group"
        >
          <Download className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          Télécharger Mieux Connaître Jésus
        </a>

        <div className="mt-14 pt-8 border-t border-spiritual-200 dark:border-spiritual-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-spiritual-500 dark:text-spiritual-400">
          <p>© {new Date().getFullYear()} Mieux Connaître Jésus. Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            Application mobile 100% hors ligne et privée
          </p>
        </div>
      </div>
    </footer>
  );
}