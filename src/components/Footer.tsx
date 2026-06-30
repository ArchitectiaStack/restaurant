import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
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

  return (
    <footer className="bg-espresso text-cream pt-20 pb-8 border-t border-white/5 relative z-10" id="app-footer">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Col 1: Savor Branding (4 columns) */}
          <div className="lg:col-span-4 space-y-6" id="footer-branding">
            <button
              onClick={() => scrollToSection('hero-section')}
              className="text-left group flex items-baseline gap-1"
            >
              <span className="font-serif text-3xl font-bold tracking-tight text-cream transition-colors group-hover:text-brand-red">
                Savor<span className="text-brand-red font-sans">.</span>
              </span>
              <span className="font-sans text-[10px] tracking-widest text-cream/40 uppercase">
                Est. 2008
              </span>
            </button>
            <p className="font-sans text-xs sm:text-sm text-cream/60 leading-relaxed max-w-sm">
              We operate an uncompromising kitchen designed to match timeless regional culinary traditions with intense artistic passion and immersive, tableside theatre.
            </p>
            <div className="flex items-center gap-3">
              <a href="#instagram" className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-cream/60 hover:text-brand-red hover:bg-white/10 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#facebook" className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-cream/60 hover:text-brand-red hover:bg-white/10 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#twitter" className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-cream/60 hover:text-brand-red hover:bg-white/10 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Directory Links (2 columns) */}
          <div className="lg:col-span-2 space-y-4" id="footer-directory">
            <h4 className="font-serif text-lg font-bold">Directory</h4>
            <ul className="space-y-2 text-xs font-semibold text-cream/60">
              <li>
                <button onClick={() => scrollToSection('hero-section')} className="hover:text-brand-red transition-all cursor-pointer">
                  Main Lounge
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('recommended-dishes')} className="hover:text-brand-red transition-all cursor-pointer">
                  Chef Recommendations
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('today-specials')} className="hover:text-brand-red transition-all cursor-pointer">
                  Today's Specials
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('our-menu')} className="hover:text-brand-red transition-all cursor-pointer">
                  Digital Menu
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('master-chefs')} className="hover:text-brand-red transition-all cursor-pointer">
                  Our Culinary Masters
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Gastronomy Hours (3 columns) */}
          <div className="lg:col-span-3 space-y-4" id="footer-hours">
            <h4 className="font-serif text-lg font-bold">Gastronomy Hours</h4>
            <ul className="space-y-3 text-xs text-cream/60">
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Weekdays (Tues - Thurs)</span>
                <span className="font-bold text-cream">17:00 - 23:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>The Weekend (Fri - Sat)</span>
                <span className="font-bold text-cream font-sans">16:30 - Midnight</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Sunday Brunch Selection</span>
                <span className="font-bold text-cream">11:00 - 15:30</span>
              </li>
              <li className="flex justify-between text-brand-red font-bold">
                <span>Mondays</span>
                <span>Resting Period</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Venue Info (3 columns) */}
          <div className="lg:col-span-3 space-y-4 text-xs text-cream/60" id="footer-contacts">
            <h4 className="font-serif text-lg font-bold text-cream">Our Venue</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                <span>482 Gastronomy Avenue, Culinary Quarter, Level 4 Suite</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-red shrink-0" />
                <span>+1 (555) 394-8291 (Toll-Free Luxe)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-red shrink-0" />
                <span>concierge@savorgaute.com</span>
              </div>
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-[10px] text-brand-red font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Valet Parking Provided</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-[11px] text-cream/40 font-semibold">
          <p>© 2026 Savor Restaurant Group. All Rights Reserved. Crafted with Culinary Passion.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-cream">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-cream">Terms of Gastronomy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
