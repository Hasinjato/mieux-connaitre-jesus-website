import { useEffect, useRef } from 'react';
import { Bell, ShieldCheck, Star } from 'lucide-react';
import { AndroidIcon, CrossIcon } from './ui';
import { DOWNLOAD_URL, SCREENSHOTS } from '../data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function RealAppPreview() {
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!phoneRef.current) return;

    gsap.to(phoneRef.current, {
      y: -8,
      duration: 3,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
    });

    gsap.fromTo(
      phoneRef.current.querySelector('.phone-frame'),
      { scale: 1 },
      { scale: 1.01, duration: 3, ease: 'power1.inOut', yoyo: true, repeat: -1 },
    );
  }, []);

  return (
    <div ref={phoneRef} className="relative mx-auto w-64 sm:w-72">
      <div className="absolute -inset-8 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="phone-frame relative rounded-[2.5rem] border border-gold-300/35 bg-spiritual-50 dark:bg-spiritual-900 p-3 shadow-2xl shadow-spiritual-500/10 dark:shadow-black/50">
        <div className="overflow-hidden rounded-[2rem] bg-parchment dark:bg-spiritual-800">
          <img
            src={SCREENSHOTS[2].src}
            alt="Écran d'accueil réel de l'application Mieux Connaître Jésus"
            width={SCREENSHOTS[2].width}
            height={SCREENSHOTS[2].height}
            className="block aspect-[1/1.98] w-full object-cover object-top"
          />
        </div>
      </div>
      <div className="absolute -bottom-5 -left-5 rounded-2xl border border-gold-300/30 bg-white/95 dark:bg-spiritual-900/95 px-4 py-3 shadow-xl backdrop-blur">
        <div className="flex items-center gap-2 text-xs font-medium text-spiritual-700 dark:text-spiritual-300">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-100 dark:bg-gold-900/30 text-gold-600 dark:text-gold-400">
            <Bell className="h-3.5 w-3.5" />
          </span>
          Votre méditation du jour
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current?.querySelector('.hero-badge'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      );

      gsap.fromTo(
        textRef.current?.querySelector('h1'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: 'power2.out' },
      );

      gsap.fromTo(
        textRef.current?.querySelector('p'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out' },
      );

      gsap.fromTo(
        textRef.current?.querySelectorAll('.hero-cta a'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.3, ease: 'power2.out' },
      );

      gsap.fromTo(
        textRef.current?.querySelectorAll('.hero-stats span'),
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, delay: 0.5, ease: 'power2.out' },
      );

      gsap.fromTo(
        phoneRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 1, delay: 0.2, ease: 'power2.out' },
      );
    }, textRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="accueil" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-40">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-spiritual-500/20 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-64 w-96 rounded-full bg-gold-600/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:px-8 md:grid-cols-2">
        <div ref={textRef} className="text-center md:text-left">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-50/50 dark:bg-gold-900/20 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-700 dark:text-gold-300 hero-badge">
            <CrossIcon className="h-3.5 w-3.5" />
            Application Android · Gratuite
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] text-spiritual-900 dark:text-spiritual-50 sm:text-5xl md:text-6xl">
            Une méditation chaque jour pour{' '}
            <span className="bg-gradient-to-r from-spiritual-700 via-gold-600 to-spiritual-700 bg-clip-text text-transparent">
              mieux connaître Jésus
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-spiritual-600 dark:text-spiritual-400 md:mx-0">
            Les 365 lectures du livre « Ouvrez le trésor » dans votre poche : verset du jour,
            rappel personnalisé, widget d'accueil et suivi de lecture. Entièrement hors ligne,
            sur votre téléphone Android.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start hero-cta">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary group"
            >
              <AndroidIcon className="h-5 w-5" />
              Télécharger pour Android
            </a>
            <a
              href="#captures"
              className="btn-secondary"
            >
              Voir les captures réelles
            </a>
          </div>
          <div ref={statsRef} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-spiritual-500 dark:text-spiritual-400 md:justify-start hero-stats">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-600 dark:text-gold-400" />
              Sans collecte de données
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 text-gold-600 dark:text-gold-400" />
              Entièrement gratuite
            </span>
            <span className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-gold-600 dark:text-gold-400" />
              Rappel quotidien
            </span>
          </div>
        </div>

        <div ref={phoneRef} className="relative">
          <RealAppPreview />
        </div>
      </div>
    </section>
  );
}