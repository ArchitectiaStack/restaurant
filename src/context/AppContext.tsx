import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem, CartItem, Reservation } from '../types';

interface AppContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  
  reservations: Reservation[];
  addReservation: (res: Omit<Reservation, 'id' | 'createdAt'>) => Reservation;
  cancelReservation: (id: string) => void;
  isReservationListOpen: boolean;
  setIsReservationListOpen: (open: boolean) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('savor_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Reservations state
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('savor_reservations');
    return saved ? JSON.parse(saved) : [];
  });
  const [isReservationListOpen, setIsReservationListOpen] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('savor_cart', JSON.stringify(cart));
  }, [cart]);

  // Save reservations to local storage
  useEffect(() => {
    localStorage.setItem('savor_reservations', JSON.stringify(reservations));
  }, [reservations]);

  // Cart operations
  const addToCart = (menuItem: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prevCart.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { menuItem, quantity: 1 }];
    });
    setIsCartOpen(true); // Auto-open cart when adding an item for instant feedback
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.menuItem.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.menuItem.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce(
    (acc, item) => acc + item.menuItem.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Reservation operations
  const addReservation = (res: Omit<Reservation, 'id' | 'createdAt'>) => {
    const newReservation: Reservation = {
      ...res,
      id: `res-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [newReservation, ...prev]);
    return newReservation;
  };

  const cancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((res) => res.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        reservations,
        addReservation,
        cancelReservation,
        isReservationListOpen,
        setIsReservationListOpen,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
