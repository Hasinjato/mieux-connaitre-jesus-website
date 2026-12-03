import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { FAQ, ISSUES_URL } from '../data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        faqRef.current?.querySelectorAll('.faq-item'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: faqRef.current, start: 'top 80%' } },
      );

      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out', scrollTrigger: { trigger: ctaRef.current, start: 'top 85%' } },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="questions" className="bg-spiritual-50 dark:bg-spiritual-950 py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Questions fréquentes"
            title="Tout ce qu'il faut savoir"
          />
        </Reveal>

        <div ref={faqRef} className="space-y-3">
          {FAQ.map((item, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={item.question} delay={i * 60}>
                <div
                  className={`rounded-2xl border transition-colors faq-item ${
                    open
                      ? 'border-gold-300/40 bg-white dark:bg-spiritual-900'
                      : 'border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 hover:border-spiritual-300 dark:hover:border-spiritual-700'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-medium text-spiritual-900 dark:text-spiritual-50">{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold-600 dark:text-gold-400 shrink-0 transition-transform duration-300 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm text-spiritual-600 dark:text-spiritual-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div ref={ctaRef} className="mt-12">
          <div className="rounded-2xl border border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 p-8 text-center">
            <Mail className="w-8 h-8 text-gold-600 dark:text-gold-400 mx-auto mb-4" />
            <h3 className="font-display text-2xl font-semibold text-spiritual-900 dark:text-spiritual-50">
              Vous ne trouvez pas votre réponse ?
            </h3>
            <p className="mt-2 text-sm text-spiritual-600 dark:text-spiritual-400 max-w-md mx-auto">
              Écrivez-nous directement via le formulaire de contact, ou ouvrez une discussion sur
              la page GitHub du projet.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#contact"
                className="btn-primary"
              >
                Nous écrire
              </a>
              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                Ouvrir une discussion sur GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}