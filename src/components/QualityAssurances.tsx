import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ChefHat, BookOpen, Sparkles, ChevronDown } from 'lucide-react';

interface AssuranceItem {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  details: string;
}

export default function QualityAssurances() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const assurances: AssuranceItem[] = [
    {
      id: 'qa-1',
      icon: Leaf,
      title: 'Pristine Sourcing',
      subtitle: '100% Organic & Farm-to-Table',
      details: 'Every micro-green, truffle, and heirloom tomato is hand-selected daily from family-owned organic cooperatives, ensuring unparalleled purity and zero-carbon farm-to-table traceability.'
    },
    {
      id: 'qa-2',
      icon: ChefHat,
      title: 'Michelin Pedigree',
      subtitle: 'Expert Gastronomic Artists',
      details: 'Our kitchen is directed by masters who spent decades training in Michelin establishments. Precision, rigorous temp controls, and culinary curiosity guide every shift.'
    },
    {
      id: 'qa-3',
      icon: BookOpen,
      title: 'Exquisite Recipes',
      subtitle: 'Reimagining Heritage Classics',
      details: 'We preserve original regional preparations while using modern culinary chemistry, unique smoke infusions, and botanical balance to create a transcendent, modern experience.'
    },
    {
      id: 'qa-4',
      icon: Sparkles,
      title: 'Bespoke Hospitality',
      subtitle: 'White-Glove Tableside Service',
      details: 'Dining here is high-art theatre. From tableside cocktail smoking to intuitive servers who anticipate your needs, we treat hospitality as a custom symphony.'
    }
  ];

  return (
    <section
      id="quality-assurances"
      className="py-24 px-6 lg:px-12 bg-cream-dark/20 relative border-t border-b border-espresso/5"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
            our oath of excellence
          </span>
          <h2 className="font-serif text-4xl md:text-[44px] font-bold text-espresso mb-4">
            Quality Assurance Standard
          </h2>
          <p className="font-sans text-sm md:text-base text-espresso-light/60 max-w-2xl mx-auto">
            To earn your trust, we align every kitchen action with four pillars of culinary integrity.
            Click any pillar to inspect our detailed standards.
          </p>
        </div>

        {/* Assurances Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="assurances-grid">
          {assurances.map((item, idx) => {
            const IconComponent = item.icon;
            const isExpanded = expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="bg-white rounded-[22px] p-6 shadow-sm border border-espresso/5 hover:border-brand-red/25 hover:shadow-premium transition-all duration-300 cursor-pointer flex flex-col justify-between h-full group"
              >
                <div>
                  {/* Icon Indicator */}
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-cream transition-all duration-300">
                    <IconComponent className="h-6 w-6 stroke-[1.8]" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-espresso mb-1">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans text-xs font-semibold text-brand-red/80 uppercase tracking-wider mb-3">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-espresso/5 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-espresso-light/40 group-hover:text-espresso-light/70 font-semibold transition-all">
                    <span>Inspect Commitment</span>
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-brand-red' : ''}`} />
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden mt-3"
                      >
                        <p className="font-sans text-xs text-espresso-light/80 leading-relaxed pt-2 border-t border-dashed border-espresso/10">
                          {item.details}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
