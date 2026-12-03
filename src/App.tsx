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

export default function App() {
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