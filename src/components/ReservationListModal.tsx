import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { X, Calendar, Clock, Users, Trash2, ShieldCheck } from 'lucide-react';

export default function ReservationListModal() {
  const {
    reservations,
    cancelReservation,
    isReservationListOpen,
    setIsReservationListOpen
  } = useApp();

  return (
    <AnimatePresence>
      {isReservationListOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsReservationListOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            id="reservations-backdrop"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-lg rounded-3xl bg-cream p-6 shadow-premium border border-espresso/5 max-h-[85vh] flex flex-col"
              id="reservations-modal"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-espresso/10 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-cream">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-espresso">Your Bookings</h3>
                    <p className="font-sans text-xs text-espresso-light/60">Live reservation management</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsReservationListOpen(false)}
                  className="rounded-full p-1.5 text-espresso/60 transition-all duration-200 hover:bg-espresso/5 hover:text-espresso"
                  aria-label="Close bookings modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Reservations List */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-4">
                {reservations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Calendar className="h-12 w-12 text-espresso/20 mb-3 stroke-[1.5]" />
                    <h4 className="font-serif text-xl font-semibold text-espresso/80 mb-1">No bookings found</h4>
                    <p className="text-xs text-espresso-light/60 max-w-xs">
                      Secure an exceptional dining table in our main hall, chef's table, or garden veranda below.
                    </p>
                  </div>
                ) : (
                  reservations.map((res) => (
                    <motion.div
                      key={res.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="rounded-2xl bg-white p-4 shadow-sm border border-espresso/5 relative hover:border-espresso/15 transition-all duration-150"
                    >
                      {/* Badge */}
                      <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 border border-emerald-100">
                        <ShieldCheck className="h-3 w-3" />
                        <span>Confirmed</span>
                      </div>

                      <h4 className="font-serif text-lg font-bold text-espresso mb-3 leading-tight">
                        {res.name}
                      </h4>

                      <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-3">
                        <div className="flex items-center gap-2 text-xs text-espresso-light/70">
                          <Calendar className="h-3.5 w-3.5 text-brand-red shrink-0" />
                          <span>{res.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-espresso-light/70">
                          <Clock className="h-3.5 w-3.5 text-brand-red shrink-0" />
                          <span>{res.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-espresso-light/70">
                          <Users className="h-3.5 w-3.5 text-brand-red shrink-0" />
                          <span>{res.guests} {res.guests === 1 ? 'Guest' : 'Guests'}</span>
                        </div>
                      </div>

                      {res.specialRequests && (
                        <div className="rounded-lg bg-cream/50 p-2 text-[11px] text-espresso-light/70 border border-espresso/5 mb-3">
                          <span className="font-semibold block mb-0.5">Special Requests:</span>
                          <span className="italic">"{res.specialRequests}"</span>
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-3 border-t border-espresso/5">
                        <span className="text-[10px] text-espresso-light/40">
                          Booked on: {new Date(res.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => cancelReservation(res.id)}
                          className="flex items-center gap-1 text-[11px] font-semibold text-brand-red hover:text-brand-red-dark transition-all py-1 px-2.5 rounded-lg hover:bg-rose-50 border border-transparent hover:border-rose-100"
                          title="Cancel Reservation"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Cancel Booking</span>
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-espresso/10 pt-4 mt-4 text-center">
                <button
                  onClick={() => setIsReservationListOpen(false)}
                  className="rounded-full bg-espresso px-6 py-2.5 text-xs font-semibold text-cream hover:bg-brand-red hover:shadow-md transition-all duration-200"
                >
                  Back to Culinary Journey
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
