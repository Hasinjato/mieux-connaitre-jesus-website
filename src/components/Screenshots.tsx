import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { SCREENSHOTS } from '../data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Screenshots() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((current) => (current === null ? null : (current + SCREENSHOTS.length - 1) % SCREENSHOTS.length));
      }
      if (event.key === 'ArrowRight') {
        setSelectedIndex((current) => (current === null ? null : (current + 1) % SCREENSHOTS.length));
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  useEffect(() => {
    if (!gridRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current!.querySelectorAll('button'),
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: gridRef.current, start: 'top 80%' } },
      );
    }, gridRef.current);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!modalRef.current || selectedIndex === null) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      modalRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' },
    );

    gsap.fromTo(
      modalRef.current.querySelector('img'),
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.4, delay: 0.1, ease: 'power2.out' },
    );

    gsap.fromTo(
      modalRef.current.querySelectorAll('button'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.05, delay: 0.2, ease: 'power2.out' },
    );
  }, [selectedIndex]);

  return (
    <section id="captures" className="relative overflow-hidden bg-spiritual-50 dark:bg-spiritual-950 py-20 md:py-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-48 h-96 w-96 rounded-full bg-gold-500/8 blur-[110px]" />
        <div className="absolute bottom-0 -right-40 h-96 w-96 rounded-full bg-spiritual-500/20 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="L'application en images"
            title="Une expérience pensée pour la lecture"
            subtitle="Découvrez les écrans réels de Mieux Connaître Jésus : de la méditation du jour au calendrier, en passant par vos favoris et vos réglages personnels."
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mb-10 grid items-center gap-8 rounded-3xl border border-gold-300/25 bg-gradient-to-br from-spiritual-100 to-spiritual-50 dark:from-spiritual-900 dark:to-spiritual-950 p-5 shadow-2xl shadow-spiritual-500/10 sm:p-8 md:grid-cols-[minmax(0,0.85fr)_minmax(260px,0.45fr)] md:p-10">
            <button
              type="button"
              onClick={() => setSelectedIndex(2)}
              className="group relative overflow-hidden rounded-2xl border border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 text-left focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <img
                src={SCREENSHOTS[2].src}
                alt={SCREENSHOTS[2].alt}
                width={SCREENSHOTS[2].width}
                height={SCREENSHOTS[2].height}
                className="mx-auto block max-h-[620px] w-full object-contain transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/95 dark:bg-spiritual-900/85 px-4 py-2 text-xs font-medium text-spiritual-700 dark:text-spiritual-300 opacity-0 backdrop-blur transition group-hover:opacity-100">
                Ouvrir en grand
              </span>
            </button>
            <div className="md:pl-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
                L'écran d'accueil
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-spiritual-900 dark:text-spiritual-50 sm:text-4xl">
                La Parole vous attend chaque jour
              </h3>
              <p className="mt-4 leading-relaxed text-spiritual-600 dark:text-spiritual-400">
                Dès l'ouverture, retrouvez la méditation du jour, son verset biblique, un extrait
                de la réflexion et votre cheminement personnel. Une lecture claire, sans distraction.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 p-4">
                  <p className="font-display text-2xl font-semibold text-gold-600 dark:text-gold-400">365</p>
                  <p className="mt-1 text-spiritual-500 dark:text-spiritual-400">lectures quotidiennes</p>
                </div>
                <div className="rounded-xl border border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 p-4">
                  <p className="font-display text-2xl font-semibold text-gold-600 dark:text-gold-400">0</p>
                  <p className="mt-1 text-spiritual-500 dark:text-spiritual-400">compte nécessaire</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div ref={gridRef} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SCREENSHOTS.map((screenshot, index) => (
            <Reveal key={screenshot.src} delay={(index % 4) * 60}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative w-full overflow-hidden rounded-2xl border border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 text-left shadow-md dark:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  loading="lazy"
                  className="block aspect-[1/1.8] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 via-white/70 to-transparent dark:from-spiritual-950/95 dark:via-spiritual-950/70 dark:to-transparent px-4 pb-4 pt-10 text-xs font-medium text-spiritual-700 dark:text-spiritual-300">
                  {screenshot.label}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedIndex !== null && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={SCREENSHOTS[selectedIndex].label}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-spiritual-950/95 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Fermer la capture"
            className="absolute right-4 top-4 z-10 rounded-full border border-spiritual-700 bg-spiritual-900/90 p-3 text-spiritual-300 transition hover:bg-spiritual-800"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((selectedIndex + SCREENSHOTS.length - 1) % SCREENSHOTS.length);
            }}
            aria-label="Capture précédente"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-spiritual-700 bg-spiritual-900/90 p-3 text-spiritual-300 transition hover:bg-spiritual-800 sm:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % SCREENSHOTS.length);
            }}
            aria-label="Capture suivante"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-spiritual-700 bg-spiritual-900/90 p-3 text-spiritual-300 transition hover:bg-spiritual-800 sm:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="flex h-full max-h-[92vh] max-w-4xl flex-col items-center" onClick={(event) => event.stopPropagation()}>
            <img
              src={SCREENSHOTS[selectedIndex].src}
              alt={SCREENSHOTS[selectedIndex].alt}
              width={SCREENSHOTS[selectedIndex].width}
              height={SCREENSHOTS[selectedIndex].height}
              className="min-h-0 max-h-[calc(92vh-48px)] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm text-spiritual-400">{SCREENSHOTS[selectedIndex].label}</p>
          </div>
        </div>
      )}
    </section>
  );
}