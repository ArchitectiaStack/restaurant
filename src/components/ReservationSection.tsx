import { useState, FormEvent } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, Users, ShieldCheck, HelpCircle, Utensils, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ReservationSection() {
  const { addReservation, setIsReservationListOpen } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [seating, setSeating] = useState('Main Dining Hall');
  const [requests, setRequests] = useState('');
  
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [confirmedCode, setConfirmedCode] = useState('');

  const timeSlots = [
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBookingStatus('loading');

    setTimeout(() => {
      // Register with Context AppState
      addReservation({
        name,
        email,
        phone,
        guests,
        date,
        time,
        specialRequests: `${seating}${requests ? ` - ${requests}` : ''}`
      });

      // Generate a fancy confirmation code
      const code = `SVR-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmedCode(code);
      setBookingStatus('success');
    }, 1500);
  };

  const handleBookAnother = () => {
    setName('');
    setEmail('');
    setPhone('');
    setGuests(2);
    setDate('');
    setTime('19:00');
    setSeating('Main Dining Hall');
    setRequests('');
    setBookingStatus('idle');
  };

  return (
    <section
      id="reserve-table"
      className="py-24 px-6 lg:px-12 bg-espresso relative overflow-hidden"
    >
      {/* Semi-transparent dark overlay & organic glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-espresso-light/40 via-espresso/95 to-espresso pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />

      {/* Decorative pepper or herbs peeking out */}
      <div className="absolute right-0 bottom-10 z-10 select-none opacity-30 pointer-events-none">
        <span className="text-8xl filter drop-shadow-2xl">🌿</span>
      </div>

      <div className="mx-auto max-w-[1100px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Description Column (5 Columns) */}
          <div className="lg:col-span-5 text-cream" id="reservation-pitch">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-red block mb-3">
              bespoke arrangements
            </span>
            <h2 className="font-serif text-4xl md:text-[44px] leading-tight font-bold mb-6">
              Reserve Your Exceptional Table
            </h2>
            <p className="font-sans text-xs md:text-sm text-cream/70 leading-relaxed mb-6">
              Due to our commitment to artisanal preparation and raw ingredient aging, table spots fill rapidly. 
              Secure your place in the main hall, our garden veranda, or directly at the Chef’s Table for tableside preparation.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                <Utensils className="h-5 w-5 text-brand-red shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-bold">Chef's Table Gastronomy</h4>
                  <p className="font-sans text-[11px] text-cream/50">Interact with cooks during plates arrangement</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                <Award className="h-5 w-5 text-brand-red shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-bold">Instant SMS Confirmation</h4>
                  <p className="font-sans text-[11px] text-cream/50">Recieve a live code immediately on approval</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form Box (7 Columns) */}
          <div className="lg:col-span-7 bg-cream rounded-[28px] p-6 sm:p-8 shadow-2xl border border-espresso/10" id="reservation-form-container">
            <AnimatePresence mode="wait">
              {bookingStatus === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100"
                  >
                    <ShieldCheck className="h-10 w-10" />
                  </motion.div>

                  <h3 className="font-serif text-3xl font-bold text-espresso mb-2">Table Secured!</h3>
                  <p className="text-sm text-espresso-light/80 max-w-sm mx-auto mb-6">
                    Sensational choice, <span className="font-bold text-espresso">{name}</span>. Your booking is confirmed. 
                    An official voucher details copy has been saved to your local list.
                  </p>

                  {/* Confirmed Ticket details */}
                  <div className="bg-white rounded-2xl p-5 max-w-xs mx-auto mb-8 border border-espresso/5 shadow-xs text-left space-y-2">
                    <div className="flex justify-between text-xs border-b border-espresso/5 pb-2">
                      <span className="text-espresso/40 uppercase font-bold">Booking Code</span>
                      <span className="font-sans font-extrabold text-brand-red">{confirmedCode}</span>
                    </div>
                    <div className="flex justify-between text-xs pt-1">
                      <span className="text-espresso/40">Guests:</span>
                      <span className="font-semibold text-espresso">{guests} Guests</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-espresso/40">Date:</span>
                      <span className="font-semibold text-espresso">{date}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-espresso/40">Time:</span>
                      <span className="font-semibold text-espresso">{time}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-espresso/40">Seating:</span>
                      <span className="font-semibold text-espresso">{seating}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => setIsReservationListOpen(true)}
                      className="rounded-full bg-espresso px-6 py-3 text-xs font-bold text-cream hover:bg-brand-red hover:shadow-md transition-all duration-200"
                    >
                      Manage All Bookings
                    </button>
                    <button
                      onClick={handleBookAnother}
                      className="rounded-full bg-transparent border-2 border-espresso/20 px-6 py-3 text-xs font-bold text-espresso hover:bg-espresso/5 transition-all duration-200"
                    >
                      Book Another Table
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleBookingSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Guest Count */}
                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5 flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-brand-red" />
                        <span>Dining Party size</span>
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date picker */}
                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-brand-red" />
                        <span>Date</span>
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Time Slot Selector */}
                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5 flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-brand-red" />
                        <span>Time Slot</span>
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Seating Preference */}
                    <div>
                      <label className="block text-xs font-bold text-espresso mb-1.5 flex items-center gap-1.5">
                        <Utensils className="h-3.5 w-3.5 text-brand-red" />
                        <span>Seating Preference</span>
                      </label>
                      <select
                        value={seating}
                        onChange={(e) => setSeating(e.target.value)}
                        className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                      >
                        <option value="Main Dining Hall">Main Dining Hall (Atmospheric)</option>
                        <option value="Garden Veranda">Garden Veranda (Al Fresco)</option>
                        <option value="Chef's Counter">Chef's Counter (Interactive)</option>
                        <option value="Private Salon">Private Salon (Exclusive)</option>
                      </select>
                    </div>
                  </div>

                  {/* Personal details */}
                  <div className="border-t border-espresso/10 pt-4 mt-2 space-y-3">
                    <h4 className="font-serif text-sm font-bold text-espresso mb-2">Contact Details</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Full Name"
                          className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address"
                          className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Mobile Number (for live SMS code)"
                        className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Special notes */}
                  <div>
                    <textarea
                      rows={2}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      placeholder="Special requests (dietary constraints, anniversary, custom flower arrangements)..."
                      className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-espresso focus:border-brand-red focus:outline-hidden resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={bookingStatus === 'loading'}
                    className="w-full rounded-full bg-brand-red py-3 text-xs font-bold text-cream hover:bg-brand-red-dark transition-all duration-200 hover:shadow-lg disabled:opacity-50 flex items-center justify-center cursor-pointer"
                  >
                    {bookingStatus === 'loading' ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-cream border-t-transparent" />
                    ) : (
                      <span>Secure Table Spot Reservation</span>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
