import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { Search, SlidersHorizontal, Plus, Flame, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import chefImage from '../assets/images/chef_with_cloche_1782760081512.jpg';

export default function MenuSection() {
  const { addToCart, searchQuery, setSearchQuery } = useApp();
  
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'starters' | 'mains' | 'desserts' | 'drinks'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(50);
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');
  const [showFilters, setShowFilters] = useState(false);

  // Dynamic Categories list with count
  const categories = useMemo(() => {
    const list = [
      { id: 'all', label: 'All Selection' },
      { id: 'starters', label: 'Starters' },
      { id: 'mains', label: 'Mains' },
      { id: 'desserts', label: 'Desserts' },
      { id: 'drinks', label: 'Drinks' }
    ];
    return list.map((cat) => {
      const count = cat.id === 'all' 
        ? MENU_ITEMS.length 
        : MENU_ITEMS.filter(item => item.category === cat.id).length;
      return { ...cat, count };
    });
  }, []);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesPrice = item.price <= maxPrice;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0; // default order
    });
  }, [selectedCategory, maxPrice, searchQuery, sortBy]);

  return (
    <section
      id="our-menu"
      className="py-24 px-6 lg:px-12 bg-cream relative"
    >
      <div className="mx-auto max-w-[1320px]">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
            la carte gastronomique
          </span>
          <h2 className="font-serif text-4xl md:text-[44px] font-bold text-espresso mb-4">
            Browse Our Full Menu
          </h2>
          <p className="font-sans text-sm md:text-base text-espresso-light/60 max-w-2xl mx-auto">
            Indulge in a sensory selection ranging from cold-pressed botanical starters to high-tier aged meats and patisserie sculptures.
          </p>
        </div>

        {/* Search, Filter, & Options Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 w-full bg-white p-4 rounded-3xl border border-espresso/5 shadow-sm">
          {/* Inner Search Bar */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-espresso/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter dishes in real-time..."
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-cream/50 text-xs font-sans text-espresso border border-transparent focus:border-brand-red/30 focus:outline-hidden"
            />
          </div>

          {/* Interactive filter toggle and Sorting */}
          <div className="flex items-center gap-4 w-full md:w-auto justify-end">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                showFilters || maxPrice < 50
                  ? 'bg-brand-red text-cream shadow-xs'
                  : 'bg-cream text-espresso hover:bg-espresso/5'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filters {maxPrice < 50 && `(Max: $${maxPrice})`}</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-espresso/40 font-sans">Sort By</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-cream border-0 rounded-2xl px-3 py-2 text-xs font-bold text-espresso outline-hidden cursor-pointer"
              >
                <option value="default">Chef’s Choice</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Critic Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible Filters Drawer inside Menu */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="p-6 rounded-3xl bg-cream-dark/30 border border-espresso/5 flex flex-col md:flex-row gap-8 items-center justify-between">
                <div className="w-full md:max-w-md">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-espresso">Maximum Budget Limit</label>
                    <span className="text-sm font-bold text-brand-red">${maxPrice}.00</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    step="1"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-brand-red cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-espresso-light/40 font-semibold mt-1">
                    <span>$10.00</span>
                    <span>$30.00</span>
                    <span>$50.00</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setMaxPrice(50);
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setSortBy('default');
                    }}
                    className="rounded-xl border border-espresso/10 bg-white px-4 py-2 text-xs font-bold text-espresso hover:bg-espresso/5"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-brand-red text-cream shadow-md scale-105'
                  : 'bg-white text-espresso hover:bg-cream-dark border border-espresso/5'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                selectedCategory === cat.id 
                  ? 'bg-cream-dark text-brand-red' 
                  : 'bg-cream text-espresso-light/60'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Main Columns: Grid Layout with chef illustration side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left / Main Grid of menu items (8 Columns) */}
          <div className="lg:col-span-8 space-y-4" id="menu-items-container">
            <AnimatePresence mode="popLayout">
              {filteredItems.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-[22px] p-12 text-center border border-dashed border-espresso/20"
                >
                  <Filter className="h-12 w-12 text-espresso/20 mx-auto mb-3" />
                  <h4 className="font-serif text-xl font-semibold text-espresso mb-1">No delicacies matched your filters</h4>
                  <p className="text-xs text-espresso-light/60 max-w-sm mx-auto">
                    Try adjusting your budget limit slider, typing a simpler term, or switching the culinary category.
                  </p>
                </motion.div>
              ) : (
                filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    key={item.id}
                    className="flex items-center gap-4 sm:gap-6 bg-white rounded-2xl p-4 shadow-sm border border-espresso/5 hover:border-brand-red/20 hover:shadow-md transition-all duration-300 group"
                  >
                    {/* Tiny Image */}
                    <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl bg-cream border border-espresso/5 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80';
                        }}
                      />
                      {item.isSpecial && (
                        <div className="absolute top-1 right-1 bg-brand-red rounded-full p-1 shadow-xs">
                          <Flame className="h-2.5 w-2.5 text-cream fill-cream" />
                        </div>
                      )}
                    </div>

                    {/* Meta and Copy */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline gap-2 mb-1.5">
                        <h4 className="font-serif text-lg sm:text-xl font-bold text-espresso group-hover:text-brand-red transition-all leading-tight truncate">
                          {item.name}
                        </h4>
                        <span className="font-sans text-base sm:text-lg font-extrabold text-brand-red">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-espresso-light/60 leading-relaxed max-w-[500px] mb-2 sm:mb-0 line-clamp-2 sm:line-clamp-none">
                        {item.description}
                      </p>
                    </div>

                    {/* Quick Add Action button */}
                    <button
                      onClick={() => addToCart(item)}
                      className="rounded-full bg-cream text-espresso hover:bg-brand-red hover:text-cream h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center transition-all duration-200 shrink-0 group-hover:shadow-sm cursor-pointer"
                      title="Add to Feast"
                    >
                      <Plus className="h-5 w-5 stroke-[2.5]" />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Right Spotlight Card featuring chef & highlight info (4 Columns) */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-espresso rounded-[22px] p-6 text-cream relative overflow-hidden shadow-premium"
            >
              {/* Backlight element */}
              <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-brand-red/20 blur-2xl pointer-events-none" />

              <span className="font-sans text-[10px] uppercase font-bold text-brand-red tracking-widest block mb-4">
                chef's special notice
              </span>

              <h3 className="font-serif text-2xl font-bold leading-tight mb-3">
                Need guidance through our selections?
              </h3>

              <p className="font-sans text-xs text-cream/70 leading-relaxed mb-6">
                Our kitchen suggests initiating your dinner with the signature <span className="text-brand-red font-semibold">Truffle Burrata</span>, 
                moving towards the dry-aged <span className="text-brand-red font-semibold">Prime Ribeye Steak</span>, and completing 
                the night with the molten <span className="text-brand-red font-semibold">Yuzu Tart</span>.
              </p>

              {/* Chef mini signature banner */}
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <img
                  src={chefImage}
                  alt="Chef signature portrait"
                  className="h-12 w-12 object-contain bg-cream/10 rounded-lg"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="font-serif text-sm font-bold text-cream">Chef Marco Pierre</h5>
                  <p className="font-sans text-[10px] text-cream/50 uppercase tracking-wider">Executive Chef</p>
                </div>
              </div>
            </motion.div>

            {/* Quick booking link banner */}
            <div className="bg-brand-red rounded-[22px] p-6 text-cream shadow-md border border-brand-red-dark">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
                <h4 className="font-serif text-lg font-bold">Chef's Table Available</h4>
              </div>
              <p className="font-sans text-xs text-cream/85 leading-relaxed mb-4">
                Book our premium bar-side or veranda seating for personal interactives with the culinary staff tonight.
              </p>
              <button
                onClick={() => {
                  const el = document.getElementById('reserve-table');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full rounded-xl bg-white py-2.5 text-xs font-bold text-brand-red hover:bg-cream transition-all duration-200"
              >
                Secure Chef's Spot
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
