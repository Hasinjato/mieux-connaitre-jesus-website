import { useEffect, useRef, useState, type ReactNode } from 'react';

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  const alignClasses = align === 'left' ? 'text-left max-w-2xl' : 'text-center max-w-3xl mx-auto';

  return (
    <div className={`${alignClasses} mb-14 px-4`}>
      <p className="text-gold-600 dark:text-gold-400 uppercase tracking-[0.25em] text-xs font-semibold mb-4">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-spiritual-900 dark:text-spiritual-50">
        {title}
      </h2>
      <div className="ornament my-6 text-gold-500">
        <CrossIcon />
      </div>
      {subtitle && (
        <p className="mt-6 text-lg text-spiritual-600 dark:text-spiritual-400 leading-relaxed font-body">{subtitle}</p>
      )}
    </div>
  );
}

export function AndroidIcon({ className = 'inline-block w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.1 8.2 5.65 5.7l.9-.52 1.48 2.56A7.3 7.3 0 0 1 12 6.8c1.45 0 2.8.35 3.97.94l1.48-2.56.9.52-1.45 2.5A6.1 6.1 0 0 1 19 13H5a6.1 6.1 0 0 1 2.1-4.8ZM8.6 11a.72.72 0 1 0 0-1.44.72.72 0 0 0 0 1.44Zm6.8 0a.72.72 0 1 0 0-1.44.72.72 0 0 0 0 1.44ZM5 14h14v3.8a1.2 1.2 0 0 1-1.2 1.2h-.8v2.2a.8.8 0 1 1-1.6 0V19h-6.8v2.2a.8.8 0 1 1-1.6 0V19h-.8A1.2 1.2 0 0 1 5 17.8V14Zm-2 0a1 1 0 0 1 2 0v3.2a1 1 0 1 1-2 0V14Zm16 0a1 1 0 1 1 2 0v3.2a1 1 0 1 1-2 0V14Z" />
    </svg>
  );
}

export function CrossIcon({ className = 'inline-block w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3v18M7 8h10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-spiritual-500 to-gold-500 z-50 origin-left transform transition-transform duration-100"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}