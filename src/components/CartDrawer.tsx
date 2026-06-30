import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle, ArrowRight } from 'lucide-react';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useApp();

  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [address, setAddress] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [diningOption, setDiningOption] = useState<'delivery' | 'dine-in'>('dine-in');

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setCheckoutStatus('loading');
    setTimeout(() => {
      setCheckoutStatus('success');
      setTimeout(() => {
        clearCart();
        setCheckoutStatus('idle');
        setIsCartOpen(false);
        setAddress('');
        setTableNumber('');
      }, 3500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => checkoutStatus !== 'loading' && setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            id="cart-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-premium"
            id="cart-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/10 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-cream">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-espresso">Your Feast</h3>
                  <p className="font-sans text-xs text-espresso-light/60">Selected culinary creations</p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-2 text-espresso/60 transition-all duration-200 hover:bg-espresso/5 hover:text-espresso"
                aria-label="Close cart"
                id="close-cart-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStatus === 'success' ? (
                <div className="flex h-full flex-col items-center justify-center text-center" id="checkout-success-state">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
                  >
                    <CheckCircle className="h-12 w-12" />
                  </motion.div>
                  <h4 className="font-serif text-3xl font-bold text-espresso mb-2">Order Confirmed!</h4>
                  <p className="text-sm text-espresso-light/80 max-w-xs">
                    Our master chefs have received your request and are commencing preparation of your culinary journey.
                  </p>
                  {diningOption === 'dine-in' ? (
                    <span className="mt-4 rounded-full bg-espresso/5 px-4 py-1 text-xs font-semibold text-espresso">
                      Table Number: {tableNumber || 'Selected Table'}
                    </span>
                  ) : (
                    <span className="mt-4 rounded-full bg-espresso/5 px-4 py-1 text-xs font-semibold text-espresso">
                      Delivering to Address
                    </span>
                  )}
                  <p className="mt-8 text-xs text-espresso-light/40 animate-pulse">Closing details in a moment...</p>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12" id="cart-empty-state">
                  <ShoppingBag className="h-16 w-16 text-espresso/15 mb-4 stroke-[1.5]" />
                  <h4 className="font-serif text-2xl font-semibold text-espresso/80 mb-2">Your cloche is empty</h4>
                  <p className="text-sm text-espresso-light/60 max-w-xs mb-6">
                    Browse our gourmet selection and add exquisite dishes to begin your sophisticated dining experience.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="rounded-full bg-espresso px-6 py-2.5 text-sm font-semibold text-cream transition-all duration-200 hover:bg-brand-red hover:shadow-md"
                  >
                    Explore Our Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-6" id="cart-items-list">
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={item.menuItem.id}
                      className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-sm border border-espresso/5 hover:border-espresso/10 transition-all duration-200"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-serif text-lg font-semibold text-espresso truncate">{item.menuItem.name}</h5>
                          <span className="font-sans text-sm font-bold text-brand-red">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-espresso-light/60 truncate mb-2">{item.menuItem.description}</p>
                        
                        <div className="flex items-center justify-between">
                          {/* Counter */}
                          <div className="flex items-center gap-1 rounded-full bg-cream px-2 py-1 border border-espresso/5">
                            <button
                              onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                              className="rounded-full p-1 text-espresso/60 transition-all duration-150 hover:bg-white hover:text-espresso"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-espresso">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                              className="rounded-full p-1 text-espresso/60 transition-all duration-150 hover:bg-white hover:text-espresso"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {/* Delete */}
                          <button
                            onClick={() => removeFromCart(item.menuItem.id)}
                            className="text-espresso-light/40 transition-all duration-150 hover:text-brand-red p-1.5"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Dining Options Form */}
                  <form onSubmit={handleCheckout} className="border-t border-espresso/10 pt-6 space-y-4">
                    <h5 className="font-serif text-xl font-bold text-espresso mb-2">Dining Arrangements</h5>
                    
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-cream border border-espresso/5">
                      <button
                        type="button"
                        onClick={() => setDiningOption('dine-in')}
                        className={`py-2 text-xs font-semibold rounded-lg transition-all duration-150 ${
                          diningOption === 'dine-in'
                            ? 'bg-white text-brand-red shadow-xs'
                            : 'text-espresso/60 hover:text-espresso'
                        }`}
                      >
                        Dine-In / At Table
                      </button>
                      <button
                        type="button"
                        onClick={() => setDiningOption('delivery')}
                        className={`py-2 text-xs font-semibold rounded-lg transition-all duration-150 ${
                          diningOption === 'delivery'
                            ? 'bg-white text-brand-red shadow-xs'
                            : 'text-espresso/60 hover:text-espresso'
                        }`}
                      >
                        Gourmet Delivery
                      </button>
                    </div>

                    {diningOption === 'dine-in' ? (
                      <div>
                        <label className="block text-xs font-semibold text-espresso-light/70 mb-1">
                          Table Number (or write Bar/Lounge)
                        </label>
                        <input
                          type="text"
                          required
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="e.g. Table 4, Veranda, Bar Spot"
                          className="w-full rounded-xl border border-espresso/10 bg-white px-4 py-2 text-sm text-espresso focus:border-brand-red focus:outline-hidden"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-semibold text-espresso-light/70 mb-1">
                          Delivery Address
                        </label>
                        <textarea
                          required
                          rows={2}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Please enter your complete suite or residence address..."
                          className="w-full rounded-xl border border-espresso/10 bg-white px-4 py-2 text-sm text-espresso focus:border-brand-red focus:outline-hidden resize-none"
                        />
                      </div>
                    )}

                    {/* Submit Drawer Panel footer */}
                    <div className="border-t border-espresso/10 pt-6 space-y-4">
                      <div className="flex justify-between text-sm font-semibold text-espresso-light/80">
                        <span>Gastronomy Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-espresso-light/60">
                        <span>Luxury Service & GST</span>
                        <span>Inclusive</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold text-espresso border-t border-espresso/5 pt-3">
                        <span>Grand Total</span>
                        <span className="text-brand-red">${cartTotal.toFixed(2)}</span>
                      </div>

                      <button
                        type="submit"
                        disabled={checkoutStatus === 'loading'}
                        className="w-full flex items-center justify-center gap-2 rounded-full bg-brand-red py-3 text-sm font-bold text-cream hover:bg-brand-red-dark transition-all duration-200 hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                      >
                        {checkoutStatus === 'loading' ? (
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-cream border-t-transparent" />
                        ) : (
                          <>
                            <span>Authorize Order</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
