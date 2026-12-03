import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Screenshots from './components/Screenshots';
import Features from './components/Features';
import AboutBook from './components/AboutBook';
import HowToGet from './components/HowToGet';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ScrollProgress } from './components/ui';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Refresh ScrollTrigger on route/load changes
    ScrollTrigger.refresh();

    // Smooth scroll for anchor links
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.matches('a[href^="#"]')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.slice(1);
        if (id) {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', `#${id}`);
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="min-h-screen bg-spiritual-50 dark:bg-spiritual-950 text-spiritual-900 dark:text-spiritual-50">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Screenshots />
        <Features />
        <AboutBook />
        <HowToGet />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}