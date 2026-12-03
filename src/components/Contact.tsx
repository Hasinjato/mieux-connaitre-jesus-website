import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Mail, Send } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { CONTACT_EMAIL } from '../data';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const mailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Message de ${name || 'un visiteur du site'}`;
    const body = `${message}\n\n—\nEnvoyé par : ${name}\nAdresse de réponse : ${email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  useEffect(() => {
    if (!formRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current!.querySelectorAll('label, input, textarea, button, p'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: formRef.current, start: 'top 80%' } },
      );
    }, formRef.current);

    return () => ctx.revert();
  }, []);

  const inputClass =
    'w-full rounded-xl border border-spiritual-200 dark:border-spiritual-700 bg-white dark:bg-spiritual-900 px-4 py-3 text-sm text-spiritual-900 dark:text-spiritual-50 placeholder:text-spiritual-400 dark:placeholder:text-spiritual-500 outline-none transition-colors focus:border-gold-500/60 focus:ring-1 focus:ring-gold-500/40';

  return (
    <section id="contact" className="bg-spiritual-50 dark:bg-spiritual-950 py-20 md:py-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Écrivez-nous"
            subtitle="Une question, une suggestion ou une remarque sur l'application ? Envoyez-nous un message, nous serons heureux de vous lire."
          />
        </Reveal>

        <form
          ref={formRef}
          onSubmit={mailto}
          className="rounded-3xl border border-spiritual-200 dark:border-spiritual-800 bg-white dark:bg-spiritual-900 p-7 md:p-9 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-spiritual-700 dark:text-spiritual-300">
                Votre nom
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Marie Dupont"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-spiritual-700 dark:text-spiritual-300">
                Votre adresse e-mail
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="marie@exemple.fr"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-spiritual-700 dark:text-spiritual-300">
              Votre message
            </label>
            <textarea
              id="contact-message"
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Bonjour, je souhaiterais vous faire part d'une suggestion…"
              className={`${inputClass} resize-none`}
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full group"
          >
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            Envoyer le message
          </button>
          <p className="flex items-center justify-center gap-2 text-xs text-spiritual-500 dark:text-spiritual-400">
            <Mail className="w-3.5 h-3.5" />
            Votre messagerie s'ouvrira pour envoyer le message à {CONTACT_EMAIL}
          </p>
        </form>
      </div>
    </section>
  );
}