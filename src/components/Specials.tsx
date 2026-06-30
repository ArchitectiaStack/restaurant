import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data';
import { Plus, Flame, Star, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function Specials() {
  const { addToCart } = useApp();

  const specialItems = MENU_ITEMS.filter((item) => item.isSpecial);

  return (
    <section
      id="today-specials"
      className="py-24 px-6 lg:px-12 bg-cream relative overflow-hidden"
    >
      {/* Absolute decorative blurred shapes */}
      <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />
      
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
              gastronomic theatre
            </span>
            <h2 className="font-serif text-4xl md:text-[44px] font-bold text-espresso">
              Today's Exclusive Specials
            </h2>
          </div>
          <p className="font-sans text-sm md:text-base text-espresso-light/60 max-w-md">
            Rare ingredients, custom seasoning configurations, and aged cuts prepared in limited batches exclusively for tonight.
          </p>
        </div>

        {/* Specials Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="specials-grid">
          {specialItems.slice(0, 4).map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="flex flex-col sm:flex-row bg-white rounded-[22px] shadow-premium hover:shadow-premium-hover transition-all duration-300 overflow-hidden border border-espresso/5 h-full group"
            >
              {/* Image Column */}
              <div className="sm:w-1/2 relative h-64 sm:h-auto overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80';
                  }}
                />
                
                {/* Special Ribbon Badge */}
                <div className="absolute top-4 left-4 rounded-full bg-brand-red px-3.5 py-1 text-[9px] font-extrabold text-cream uppercase tracking-widest flex items-center gap-1 shadow-md">
                  <Award className="h-3 w-3" />
                  <span>Exclusive</span>
                </div>
              </div>

              {/* Description Column */}
              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="text-amber-400 text-xs">★</span>
                    <span className="text-xs font-bold text-espresso">{dish.rating || '4.9'} Rating</span>
                    <span className="text-espresso/20">•</span>
                    <span className="text-[10px] text-espresso-light/60 font-semibold uppercase">{dish.category}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-espresso mb-2 group-hover:text-brand-red transition-all">
                    {dish.name}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-espresso-light/70 leading-relaxed mb-4">
                    {dish.description}
                  </p>

                  <div className="flex gap-3 mb-6 flex-wrap">
                    <span className="rounded-lg bg-cream px-2 py-1 text-[10px] font-bold text-espresso-light">
                      Fresh Harvest
                    </span>
                    <span className="rounded-lg bg-cream px-2 py-1 text-[10px] font-bold text-espresso-light">
                      House Aged
                    </span>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between border-t border-espresso/5 pt-4">
                  <div>
                    <span className="block text-[10px] text-espresso-light/40 uppercase font-bold tracking-wider">price</span>
                    <span className="font-sans text-xl font-extrabold text-brand-red">
                      ${dish.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart(dish)}
                    className="flex items-center gap-1.5 rounded-full bg-brand-red px-5 py-2.5 text-xs font-bold text-cream hover:bg-brand-red-dark transition-all duration-150 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add to Feast</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
