import { useState } from 'react';
import { CHEFS } from '../data';
import { Chef } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Award, Sparkles, X, ChevronRight } from 'lucide-react';

export default function MasterChefs() {
  const [activeChef, setActiveChef] = useState<Chef | null>(null);

  return (
    <section
      id="master-chefs"
      className="py-24 px-6 lg:px-12 bg-cream-dark/10 relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
            guardians of flavor
          </span>
          <h2 className="font-serif text-4xl md:text-[44px] font-bold text-espresso mb-4">
            Meet Our Master Chefs
          </h2>
          <p className="font-sans text-sm md:text-base text-espresso-light/60 max-w-2xl mx-auto">
            Hailing from elite kitchens worldwide, our team matches technical perfection with pure artistry to compose every plate.
          </p>
        </div>

        {/* Chefs Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="chefs-grid">
          {CHEFS.map((chef, idx) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setActiveChef(chef)}
              className="group bg-white rounded-[22px] shadow-premium hover:shadow-premium-hover transition-all duration-300 overflow-hidden border border-espresso/5 flex flex-col cursor-pointer h-full"
            >
              {/* Chef Portrait */}
              <div className="relative h-80 w-full overflow-hidden shrink-0 bg-cream">
                <img
                  src={chef.avatar}
                  alt={chef.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Role Overlay Tag */}
                <div className="absolute bottom-4 left-4 bg-espresso/90 backdrop-blur-xs px-4 py-1.5 rounded-xl text-xs font-bold text-cream tracking-wide">
                  {chef.role}
                </div>
              </div>

              {/* Chef Copy */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-espresso group-hover:text-brand-red transition-all mb-1">
                    {chef.name}
                  </h3>
                  <p className="font-sans text-xs font-bold text-brand-red uppercase tracking-wider mb-3">
                    Specialty: {chef.specialty}
                  </p>
                  <p className="font-sans text-xs md:text-sm text-espresso-light/70 leading-relaxed line-clamp-2">
                    {chef.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-espresso/5 flex items-center justify-between text-xs font-semibold text-espresso-light/50 group-hover:text-espresso transition-all">
                  <span>View Chef's Biography</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Chef Biography Modal */}
      <AnimatePresence>
        {activeChef && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveChef(null)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-2xl rounded-[32px] bg-cream overflow-hidden shadow-premium border border-espresso/5 flex flex-col md:flex-row max-h-[90vh] md:max-h-none"
              >
                {/* Left: Chef Avatar */}
                <div className="md:w-1/2 relative h-64 md:h-auto bg-espresso">
                  <img
                    src={activeChef.avatar}
                    alt={activeChef.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 text-cream">
                    <span className="bg-brand-red px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                      Staff Spot
                    </span>
                    <h4 className="font-serif text-2xl font-bold mt-2">{activeChef.name}</h4>
                    <p className="text-xs text-cream/80 font-medium">{activeChef.role}</p>
                  </div>
                </div>

                {/* Right: Chef Info */}
                <div className="md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto">
                  {/* Close btn */}
                  <button
                    onClick={() => setActiveChef(null)}
                    className="absolute top-6 right-6 rounded-full p-2 text-espresso/60 hover:bg-espresso/5 hover:text-espresso transition-all"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="space-y-6">
                    <div>
                      <span className="font-sans text-[10px] uppercase font-bold text-brand-red tracking-widest block mb-1">
                        gastronomic background
                      </span>
                      <h3 className="font-serif text-xl font-bold text-espresso">Professional Philosophy</h3>
                    </div>

                    <p className="font-sans text-xs md:text-sm text-espresso-light/80 leading-relaxed italic">
                      "{activeChef.bio}"
                    </p>

                    <div className="space-y-3 pt-4 border-t border-espresso/5">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-brand-red" />
                        <div>
                          <span className="block text-[10px] text-espresso-light/40 uppercase font-bold">signature specialty</span>
                          <span className="text-xs font-bold text-espresso">{activeChef.specialty}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-brand-red" />
                        <div>
                          <span className="block text-[10px] text-espresso-light/40 uppercase font-bold">culinary objective</span>
                          <span className="text-xs font-bold text-espresso">Fidelity to raw elements, sensory delight</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-espresso/5 text-center md:text-left">
                    <button
                      onClick={() => {
                        setActiveChef(null);
                        const el = document.getElementById('reserve-table');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="rounded-full bg-espresso px-5 py-2.5 text-xs font-bold text-cream hover:bg-brand-red transition-all duration-200"
                    >
                      Book Table with {activeChef.name.split(' ')[0]}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
