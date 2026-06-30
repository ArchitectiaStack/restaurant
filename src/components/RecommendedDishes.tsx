import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data';
import { Star, Flame, Clock, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import mouseMascot from '../assets/images/mouse_mascot_1782760095619.jpg';

export default function RecommendedDishes() {
  const { addToCart } = useApp();

  // Filter items that are recommended
  const recommendedDishes = MENU_ITEMS.filter((item) => item.isRecommended);

  return (
    <section
      id="recommended-dishes"
      className="py-24 px-6 lg:px-12 bg-cream-dark/30 relative"
    >
      {/* Decorative ratatouille mouse mascot on the left edge of the section */}
      <div className="absolute -left-12 top-10 z-15 hidden xl:block select-none pointer-events-none">
        <motion.div
          animate={{ x: [0, 20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-28 h-28"
        >
          {/* Peeking mouse mascot */}
          <img
            src={mouseMascot}
            alt="Cute mouse mascot"
            className="w-full h-full object-contain rounded-full border-4 border-cream shadow-md"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -top-3 -right-2 bg-brand-red text-cream text-[9px] font-bold px-2 py-0.5 rounded-full rotate-12 shadow-sm uppercase tracking-wider">
            Guest Critic
          </div>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
            highly acclaimed
          </span>
          <h2 className="font-serif text-4xl md:text-[44px] font-bold text-espresso mb-4">
            Chef's Recommended Creations
          </h2>
          <p className="font-sans text-sm md:text-base text-espresso-light/60 max-w-2xl mx-auto">
            These dishes have defined our signature gastronomy this season, designed with
            uncompromising precision, locally harvested organics, and intense passion.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch" id="recommended-grid">
          {recommendedDishes.slice(0, 3).map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col bg-white rounded-[22px] shadow-premium hover:shadow-premium-hover hover:-translate-y-2 transition-all duration-300 overflow-hidden border border-espresso/5 h-full group"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden shrink-0">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80';
                  }}
                />
                
                {/* Overlay details */}
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <span className="rounded-full bg-espresso/90 backdrop-blur-xs px-3 py-1 text-[10px] font-bold text-cream flex items-center gap-1">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    {dish.rating?.toFixed(1) || '4.9'}
                  </span>
                  {dish.calories && (
                    <span className="rounded-full bg-cream/95 backdrop-blur-xs px-3 py-1 text-[10px] font-bold text-espresso flex items-center gap-1">
                      <Flame className="h-3 w-3 text-brand-red" />
                      {dish.calories} kcal
                    </span>
                  )}
                </div>

                {dish.prepTime && (
                  <div className="absolute bottom-4 right-4 rounded-full bg-white/90 backdrop-blur-xs px-3 py-1 text-[10px] font-bold text-espresso flex items-center gap-1">
                    <Clock className="h-3 w-3 text-espresso-light" />
                    {dish.prepTime}
                  </div>
                )}
              </div>

              {/* Content Box */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="font-serif text-xl font-bold text-espresso group-hover:text-brand-red transition-colors duration-200">
                      {dish.name}
                    </h3>
                    <span className="font-sans text-lg font-bold text-brand-red shrink-0">
                      ${dish.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="font-sans text-xs md:text-sm text-espresso-light/75 leading-relaxed mb-6">
                    {dish.description}
                  </p>
                </div>

                {/* Card Action */}
                <button
                  onClick={() => addToCart(dish)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-espresso py-3 text-xs font-bold text-cream hover:bg-brand-red transition-all duration-200 group-hover:shadow-md cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                  <span>Add to Feast</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
