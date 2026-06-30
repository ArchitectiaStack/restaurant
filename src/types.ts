export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  image: string;
  isSpecial?: boolean;
  isRecommended?: boolean;
  rating?: number;
  calories?: number;
  prepTime?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequests?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  role: string;
  comment: string;
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  specialty: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readTime: string;
}
