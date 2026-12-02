import { DOWNLOAD_URL } from '../data';
import { CrossIcon } from './ui';
import { Download } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-night-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[50rem] h-72 bg-gold-500/10 blur-[110px] rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-500/12 border border-gold-500/35 text-gold-400 mb-6">
          <CrossIcon className="w-6 h-6" />
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-parchment">
          « Cherchez, et vous trouverez »
        </h2>
        <p className="mt-3 text-parchment/55 italic">Matthieu 7:7</p>

        <a
          href={DOWNLOAD_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold-500 px-8 py-4 font-semibold text-night-950 shadow-xl shadow-gold-500/25 hover:bg-gold-400 transition-colors"
        >
          <Download className="w-5 h-5" />
          Télécharger Mieux Connaître Jésus
        </a>

        <div className="mt-14 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-parchment/45">
          <p>© {new Date().getFullYear()} Mieux Connaître Jésus. Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            Application mobile 100% hors ligne et privée
          </p>
        </div>
      </div>
    </footer>
  );
}
