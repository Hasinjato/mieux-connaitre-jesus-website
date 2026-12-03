import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { CrossIcon } from './ui';
import { DOWNLOAD_URL, NAV_LINKS } from '../data';
import { gsap } from 'gsap';

type Theme = 'dark' | 'light';

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem('theme');
    if (stored) return stored === 'light' ? 'light' : 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? 'dark' : 'light')}
      aria-label={isLight ? 'Activer le mode sombre' : 'Activer le mode clair'}
      title={isLight ? 'Mode sombre' : 'Mode clair'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-spiritual-200/30 dark:border-spiritual-700/30 text-spiritual-700 dark:text-spiritual-300 transition hover:border-gold-400/60 hover:text-gold-400"
    >
      {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const navLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (open) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        mobileMenuRef.current.querySelectorAll('a, div'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.05, delay: 0.1, ease: 'power2.out' }
      );
    } else {
      gsap.to(mobileMenuRef.current, { opacity: 0, y: -20, duration: 0.2, ease: 'power2.in' });
    }
  }, [open]);

  useEffect(() => {
    if (!navLinksRef.current) return;

    const links = navLinksRef.current.querySelectorAll('a');
    gsap.fromTo(
      links,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, delay: 0.2, ease: 'power2.out' }
    );
  }, []);

  const toggleMenu = () => setOpen((prev) => !prev);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-spiritual-950/90 backdrop-blur-md shadow-lg shadow-spiritual-500/10 dark:shadow-spiritual-900/30'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20">
        <a href="#accueil" className="flex items-center gap-2.5 text-spiritual-900 dark:text-spiritual-50">
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gold-100 dark:bg-gold-900/30 border border-gold-300 dark:border-gold-700/50 text-gold-600 dark:text-gold-400">
            <CrossIcon className="w-4 h-4" />
          </span>
          <span className="font-display text-lg font-semibold tracking-wide">
            Mieux Connaître Jésus
          </span>
        </a>

        <div ref={navLinksRef} className="hidden md:flex items-center gap-8 font-display">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-spiritual-600 dark:text-spiritual-400 hover:text-gold-600 dark:hover:text-gold-400 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gold-500 after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold-600 px-5 py-2.5 text-sm font-semibold text-spiritual-950 hover:bg-gold-500 transition-colors shadow-lg shadow-gold-500/25"
          >
            <Download className="w-4 h-4" />
            Télécharger
          </a>
        </div>

        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-spiritual-700 dark:text-spiritual-300"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div
          ref={mobileMenuRef}
          className="md:hidden bg-white/95 dark:bg-spiritual-950/95 backdrop-blur-md border-t border-spiritual-200 dark:border-spiritual-800"
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            <div className="flex items-center justify-between border-b border-spiritual-200 dark:border-spiritual-800 py-3">
              <span className="text-sm font-medium text-spiritual-600 dark:text-spiritual-400">Apparence</span>
              <ThemeToggle />
            </div>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 font-medium text-spiritual-700 dark:text-spiritual-300 hover:text-gold-600 dark:hover:text-gold-400 border-b border-spiritual-200 dark:border-spiritual-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold-600 px-5 py-3 text-sm font-semibold text-spiritual-950 hover:bg-gold-500 transition-colors"
            >
              <Download className="w-4 h-4" />
              Télécharger l'application
            </a>
          </div>
        </div>
      )}
    </header>
  );
}