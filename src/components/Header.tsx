import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingBag, Calendar, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const {
    cartCount,
    setIsCartOpen,
    reservations,
    setIsReservationListOpen,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchBox, setShowSearchBox] = useState(false);

  // Monitor scroll height to make navbar opaque and floating
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Home', id: 'hero-section' },
    { label: 'Recommended', id: 'recommended-dishes' },
    { label: 'Specials', id: 'today-specials' },
    { label: 'Menu', id: 'our-menu' },
    { label: 'Chefs', id: 'master-chefs' },
    { label: 'Reserve Table', id: 'reserve-table' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-6 lg:px-12 ${
          isScrolled
            ? 'py-4 bg-cream/95 backdrop-blur-md shadow-sm border-b border-espresso/5'
            : 'py-6 bg-transparent'
        }`}
        id="main-navbar"
      >
        <div className="mx-auto max-w-[1320px] flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero-section')}
            className="flex items-center gap-2 text-left group"
          >
            <span className="font-serif text-3xl font-bold tracking-tight text-espresso transition-all duration-300 group-hover:text-brand-red">
              Savor<span className="text-brand-red font-sans">.</span>
            </span>
            <span className="hidden sm:inline-block font-sans text-[10px] tracking-widest text-espresso-light/40 uppercase mt-1">
              La Cuisine Haute
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-sans text-sm font-semibold text-espresso-light/80 hover:text-brand-red hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Utility Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Search Toggle */}
            <div className="relative">
              <AnimatePresence>
                {showSearchBox && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center bg-white border border-espresso/15 rounded-full px-3 py-1"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search culinary items..."
                      className="w-full text-xs font-sans text-espresso bg-transparent outline-hidden pr-2"
                      autoFocus
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-[10px] text-espresso/40 hover:text-espresso font-sans font-bold"
                      >
                        Clear
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setShowSearchBox(!showSearchBox)}
                className="rounded-full p-2 text-espresso hover:bg-espresso/5 transition-all duration-150"
                aria-label="Toggle search"
                id="search-toggle"
              >
                <Search className="h-5 w-5 stroke-[2]" />
              </button>
            </div>

            {/* My Bookings Trigger */}
            <button
              onClick={() => setIsReservationListOpen(true)}
              className="relative rounded-full p-2 text-espresso hover:bg-espresso/5 transition-all duration-150"
              aria-label="Open bookings"
              id="bookings-toggle"
            >
              <Calendar className="h-5 w-5 stroke-[2]" />
              {reservations.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-espresso text-[9px] font-bold text-cream animate-bounce">
                  {reservations.length}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full p-2 text-espresso hover:bg-espresso/5 transition-all duration-150"
              aria-label="Open cart"
              id="cart-toggle"
            >
              <ShoppingBag className="h-5 w-5 stroke-[2]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-red text-[9px] font-bold text-cream">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden rounded-full p-2 text-espresso hover:bg-espresso/5 transition-all duration-150"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Dark screen overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black md:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              className="fixed top-[74px] left-0 right-0 z-30 bg-cream p-6 border-b border-espresso/10 shadow-lg md:hidden flex flex-col gap-4"
              id="mobile-nav-panel"
            >
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="w-full text-left py-2 px-3 font-sans text-sm font-semibold text-espresso-light hover:bg-espresso/5 rounded-xl transition-all"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-2 pt-4 border-t border-espresso/5 text-xs text-espresso-light/60">
                <Sparkles className="h-4 w-4 text-brand-red shrink-0" />
                <span>Indulge in an exquisite, modern dining experience.</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
