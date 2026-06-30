import { motion } from 'motion/react';
import chefImage from '../assets/images/gourmet_signature_dish_1782760507207.jpg';
import { ArrowRight, Play, Star, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Drifting steam particles
  const steamParticles = Array.from({ length: 4 });

  return (
    <section
      id="hero-section"
      className="relative min-h-screen pt-28 pb-12 overflow-hidden flex items-center px-6 lg:px-12 bg-cream"
    >
      {/* Decorative organic background blur elements */}
      <div className="absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-espresso/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1320px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start z-10" id="hero-left-content">
          
          {/* Welcome Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 rounded-full bg-brand-red/10 px-4 py-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-6 border border-brand-red/15"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Award-winning Michelin standard</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-[64px] leading-[1.08] font-bold text-espresso tracking-tight mb-6"
          >
            Savor the <span className="text-brand-red italic font-medium font-serif">Passion</span> <br />
            of Fine Cuisine<span className="text-brand-red">!</span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-sans text-base md:text-lg text-espresso-light/80 leading-relaxed max-w-[560px] mb-8"
          >
            An exceptional culinary journey curated by master chef Marco Pierre. 
            Blending centuries-old heritage with bold gastronomic innovation 
            to delight all five of your senses.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <button
              onClick={() => scrollToSection('reserve-table')}
              className="group flex items-center gap-2 rounded-full bg-brand-red px-8 py-4 text-sm font-bold text-cream hover:bg-brand-red-dark hover:shadow-lg transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              id="hero-reserve-btn"
            >
              <span>Book a Table</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => scrollToSection('our-menu')}
              className="group flex items-center gap-2 rounded-full bg-transparent border-2 border-espresso/20 px-8 py-3.5 text-sm font-bold text-espresso hover:border-espresso hover:bg-espresso/5 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              id="hero-menu-btn"
            >
              <Play className="h-3.5 w-3.5 text-brand-red fill-brand-red group-hover:scale-110 transition-transform" />
              <span>Explore Menu</span>
            </button>
          </motion.div>

          {/* Mini Testimonial Area */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex items-center gap-4 border-t border-espresso/10 pt-6 w-full max-w-[480px]"
            id="hero-testimonial"
          >
            {/* Stacked Avatars */}
            <div className="flex -space-x-3">
              <img
                className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Diner profile 1"
                referrerPolicy="no-referrer"
              />
              <img
                className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                alt="Diner profile 2"
                referrerPolicy="no-referrer"
              />
              <img
                className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                alt="Diner profile 3"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
                ))}
                <span className="font-sans text-sm font-bold text-espresso ml-1">4.9</span>
              </div>
              <p className="font-sans text-xs text-espresso-light/60">
                Endorsed by <span className="font-semibold text-espresso">1,200+ Discerning Diners</span> this season
              </p>
            </div>
          </motion.div>

        </div>

        {/* Right Column: 3D Illustration & Steam */}
        <div className="lg:col-span-5 flex justify-center items-center relative" id="hero-right-content">
          
          {/* Drifting Steam Effect */}
          <div className="absolute left-[15%] md:left-[22%] top-[34%] z-20 pointer-events-none">
            {steamParticles.map((_, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 0,
                  x: 0,
                  scale: 0.6,
                  filter: 'blur(4px)'
                }}
                animate={{
                  opacity: [0, 0.5, 0.3, 0],
                  y: [-20, -140, -220],
                  x: [0, -30, -70 - (index * 20)],
                  scale: [0.6, 1.4, 2.0],
                  filter: ['blur(4px)', 'blur(10px)', 'blur(16px)']
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: index * 1.5,
                  ease: 'easeOut'
                }}
                className="absolute h-8 w-12 rounded-full bg-white/40"
              />
            ))}
          </div>

          {/* Decorative floating ingredients around chef */}
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 right-6 z-20 pointer-events-none"
          >
            <span className="text-3xl filter drop-shadow-md">🍃</span>
          </motion.div>
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-16 left-4 z-20 pointer-events-none"
          >
            <span className="text-3xl filter drop-shadow-md">🌶️</span>
          </motion.div>

          {/* Chef Image Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] flex items-center justify-center"
          >
            {/* Soft backdrop shadow behind illustration */}
            <div className="absolute inset-4 rounded-full bg-espresso/5 blur-2xl pointer-events-none" />

            <img
              src={chefImage}
              alt="Elite Gourmet Culinary Masterpiece"
              className="w-full h-full object-cover rounded-full border-8 border-espresso/10 shadow-2xl select-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
