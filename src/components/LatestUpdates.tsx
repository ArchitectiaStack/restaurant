import { useState, FormEvent } from 'react';
import { BLOG_POSTS } from '../data';
import { Mail, Calendar, Clock, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LatestUpdates() {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubStatus('loading');
    setTimeout(() => {
      setSubStatus('success');
      setEmail('');
      setTimeout(() => setSubStatus('idle'), 4000);
    }, 1200);
  };

  return (
    <section
      id="latest-updates"
      className="py-24 px-6 lg:px-12 bg-cream-dark/10"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
            our culinary journal
          </span>
          <h2 className="font-serif text-4xl md:text-[44px] font-bold text-espresso mb-4">
            Latest Gastronomy Updates
          </h2>
          <p className="font-sans text-sm md:text-base text-espresso-light/60 max-w-2xl mx-auto">
            Stay aligned with our kitchen secrets, regional ingredient sourcing trails, and luxury masterclasses.
          </p>
        </div>

        {/* Grid Layout: Blog posts + Newsletter Signup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Blog Posts list (8 Columns) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8" id="blog-grid">
            {BLOG_POSTS.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col bg-white rounded-[22px] shadow-sm hover:shadow-premium hover:-translate-y-1.5 transition-all duration-300 overflow-hidden border border-espresso/5 h-full group"
              >
                {/* Image */}
                <div className="relative h-56 w-full overflow-hidden shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Text Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-bold text-espresso-light/50 uppercase tracking-wider mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-espresso group-hover:text-brand-red transition-all mb-2 leading-snug">
                      {post.title}
                    </h3>

                    <p className="font-sans text-xs md:text-sm text-espresso-light/70 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <button className="flex items-center gap-1 text-xs font-bold text-espresso group-hover:text-brand-red transition-colors w-max cursor-pointer">
                    <span>Read Journal Entry</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Newsletter Signup Box (4 Columns) */}
          <div className="lg:col-span-4" id="newsletter-card-container">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-espresso rounded-[28px] p-6 sm:p-8 text-cream shadow-premium h-full flex flex-col justify-between relative overflow-hidden"
            >
              {/* Backglow element */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-red/15 blur-2xl pointer-events-none" />

              <div>
                <span className="font-sans text-[10px] uppercase font-bold text-brand-red tracking-widest block mb-4">
                  savor gazette subscription
                </span>

                <h3 className="font-serif text-3xl font-bold leading-tight mb-3">
                  Join Our Inner Circle
                </h3>

                <p className="font-sans text-xs text-cream/70 leading-relaxed mb-8">
                  Subscribe to receive secret off-menu releases, priority access to truffle season bookings, 
                  and bespoke masterclass invitations.
                </p>
              </div>

              {/* Form Action */}
              <AnimatePresence mode="wait">
                {subStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-3"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 shrink-0">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-cream">Subscription Confirmed!</h4>
                      <p className="font-sans text-[10px] text-cream/50">Welcome to Savor Gazette inner circle.</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubscribe}
                    className="space-y-3"
                  >
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cream/40" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your Premium Email"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-xs text-cream placeholder-cream/40 focus:border-brand-red focus:outline-hidden transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={subStatus === 'loading'}
                      className="w-full rounded-full bg-brand-red py-3 text-xs font-bold text-cream hover:bg-brand-red-dark transition-all duration-200 hover:shadow-lg disabled:opacity-50 flex items-center justify-center cursor-pointer"
                    >
                      {subStatus === 'loading' ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-cream border-t-transparent" />
                      ) : (
                        <span>Join Inner Circle</span>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
