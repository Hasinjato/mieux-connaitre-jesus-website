import { Download, FileCheck2, Smartphone, Sparkles } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';
import { DOWNLOAD_URL, STEPS } from '../data';

const STEP_ICONS = [Download, FileCheck2, Sparkles];

export default function HowToGet() {
  return (
    <section id="installation" className="relative overflow-hidden bg-spiritual-50 dark:bg-spiritual-950 py-20 md:py-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-72 bg-gold-500/8 blur-[110px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Installation"
            title="Trois étapes pour commencer"
            subtitle="Téléchargez l'application directement. Aucun compte, aucune inscription — installez et ouvrez."
          />
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Download;
            return (
              <Reveal key={step.number} delay={i * 120}>
                <div className="card-base p-8 text-center">
                  <span className="absolute top-5 right-6 font-display text-4xl font-semibold text-gold-300/30 dark:text-gold-700/30">
                    {step.number}
                  </span>
                  <div className="flex items-center justify-center w-14 h-14 mx-auto rounded-full bg-gold-100 dark:bg-gold-900/30 border border-gold-300 dark:border-gold-700/50 text-gold-600 dark:text-gold-400 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-spiritual-900 dark:text-spiritual-50 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-spiritual-600 dark:text-spiritual-400 leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 rounded-3xl border border-gold-300/25 bg-gradient-to-r from-spiritual-100 via-spiritual-50 to-spiritual-100 dark:from-spiritual-900 dark:via-spiritual-950 dark:to-spiritual-900 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-spiritual-900 dark:text-spiritual-50">
                Prêt à commencer votre parcours ?
              </h3>
              <p className="mt-2 text-spiritual-600 dark:text-spiritual-400 max-w-md">
                Téléchargez la dernière version de l'application en un clic.
              </p>
            </div>
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary whitespace-nowrap"
            >
              <Smartphone className="w-5 h-5" />
              Obtenir l'application
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}