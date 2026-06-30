import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import RecommendedDishes from './components/RecommendedDishes';
import Specials from './components/Specials';
import QualityAssurances from './components/QualityAssurances';
import MenuSection from './components/MenuSection';
import MasterChefs from './components/MasterChefs';
import ReservationSection from './components/ReservationSection';
import LatestUpdates from './components/LatestUpdates';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ReservationListModal from './components/ReservationListModal';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

function LandingPageContent() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen bg-cream select-none text-espresso">
      
      {/* Floating Header */}
      <Header />

      {/* Main Structural Core */}
      <main className="relative">
        {/* Full-height Hero Showcase */}
        <Hero />

        {/* Featured / Recommended Dishes */}
        <RecommendedDishes />

        {/* Today's Special Selections */}
        <Specials />

        {/* Pillars / Commitments information tiles */}
        <QualityAssurances />

        {/* Digital Menu Explorer with Real-time queries */}
        <MenuSection />

        {/* Master Chefs spotlighting cards */}
        <MasterChefs />

        {/* Dark espresso Reservation band */}
        <ReservationSection />

        {/* Journal logs & Newsletter */}
        <LatestUpdates />
      </main>

      {/* Standard Footer */}
      <Footer />

      {/* Auxiliary Cart slideover */}
      <CartDrawer />

      {/* Auxiliary Reservations checker popup */}
      <ReservationListModal />

      {/* Scroll to Top floating widget */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 rounded-full bg-espresso text-cream hover:bg-brand-red p-3.5 shadow-lg transition-all duration-200 cursor-pointer border border-white/10"
            aria-label="Scroll to top"
            id="scroll-to-top"
          >
            <ArrowUp className="h-4 w-4 stroke-[3]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LandingPageContent />
    </AppProvider>
  );
}
