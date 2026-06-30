import { MenuItem, Chef, Review, BlogPost } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter-1',
    name: 'Truffle Burrata',
    description: 'Creamy artisanal burrata, black truffle pesto, wild rocket, heirloom cherry tomatoes, and aged balsamic glaze.',
    price: 19.00,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&auto=format&fit=crop&q=80',
    isRecommended: true,
    rating: 4.9,
    calories: 380,
    prepTime: '12 min'
  },
  {
    id: 'starter-2',
    name: 'Crispy Calamari',
    description: 'Tender calamari rings dusted in seasoned flour, served with home-made saffron aioli and charred lemon.',
    price: 16.50,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    calories: 420,
    prepTime: '10 min'
  },
  {
    id: 'starter-3',
    name: 'Pan-Seared Scallops',
    description: 'Wild scallops, cauliflower purée, crispy pancetta lardons, and hazelnut brown butter.',
    price: 22.00,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&auto=format&fit=crop&q=80',
    isSpecial: true,
    rating: 4.9,
    calories: 290,
    prepTime: '15 min'
  },

  // Mains
  {
    id: 'main-1',
    name: 'Prime Ribeye Steak',
    description: '45-day dry-aged Aberdeen Angus ribeye, roasted bone marrow, triple-cooked chips, and green peppercorn jus.',
    price: 46.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
    isSpecial: true,
    isRecommended: true,
    rating: 5.0,
    calories: 890,
    prepTime: '25 min'
  },
  {
    id: 'main-2',
    name: 'Saffron Seafood Risotto',
    description: 'Acquerello rice, wild tiger prawns, local mussels, calamari, saffron broth, and extra virgin olive oil.',
    price: 34.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80',
    isSpecial: true,
    rating: 4.8,
    calories: 610,
    prepTime: '20 min'
  },
  {
    id: 'main-3',
    name: 'Herb-Crusted Rack of Lamb',
    description: 'Victorian lamb rack, minted pea purée, rosemary potato terrine, and red wine reduction.',
    price: 39.50,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    calories: 720,
    prepTime: '22 min'
  },
  {
    id: 'main-4',
    name: 'Wild Mushroom Fettuccine',
    description: 'House-made egg pasta, wild porcini and chanterelle mushrooms, parmigiano reggiano, and black truffle shaving.',
    price: 28.00,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&auto=format&fit=crop&q=80',
    isRecommended: true,
    rating: 4.8,
    calories: 540,
    prepTime: '14 min'
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Signature Chocolate Fondant',
    description: '70% Valrhona dark chocolate cake with a molten core, Madagascan vanilla bean ice cream, and raspberry dust.',
    price: 14.50,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
    isRecommended: true,
    rating: 4.9,
    calories: 450,
    prepTime: '15 min'
  },
  {
    id: 'dessert-2',
    name: 'Deconstructed Tiramisu',
    description: 'Espresso-soaked savoiardi, whipped mascarpone quenelle, Kahlúa gel, and dark cocoa dust.',
    price: 13.00,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    calories: 390,
    prepTime: '8 min'
  },
  {
    id: 'dessert-3',
    name: 'Yuzu Tart',
    description: 'Tangy Japanese yuzu curd, sweet pastry shell, toasted Italian meringue, and lime zest.',
    price: 14.00,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80',
    isSpecial: true,
    rating: 4.8,
    calories: 320,
    prepTime: '10 min'
  },

  // Drinks
  {
    id: 'drink-1',
    name: 'Smoked Rosemary Old Fashioned',
    description: 'Premium bourbon, Angostura bitters, rosemary syrup, orange peel, smoked tableside under glass.',
    price: 18.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=80',
    isRecommended: true,
    rating: 4.9,
    calories: 160,
    prepTime: '5 min'
  },
  {
    id: 'drink-2',
    name: 'Pomegranate & Basil Fizz',
    description: 'Fresh pomegranate juice, hand-slapped basil leaves, organic gin, and sparkling tonic.',
    price: 15.00,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    calories: 140,
    prepTime: '4 min'
  }
];

export const CHEFS: Chef[] = [
  {
    id: 'chef-1',
    name: 'Marco Pierre',
    role: 'Executive Head Chef',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=80',
    bio: 'With over 18 years in Michelin-starred establishments across Europe, Chef Marco crafts plates that honor sensory experience and visual complexity.',
    specialty: 'Dry-aged meats and complex sauces'
  },
  {
    id: 'chef-2',
    name: 'Amélie Dupont',
    role: 'Head Pastry Chef',
    avatar: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&auto=format&fit=crop&q=80',
    bio: 'Trained in Paris, Chef Amélie blends meticulous French techniques with modern flavor profiles to elevate pastry to sculpture.',
    specialty: 'Deconstructed patisserie & delicate mousses'
  },
  {
    id: 'chef-3',
    name: 'Kenji Sato',
    role: 'Sous Chef de Cuisine',
    avatar: 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&auto=format&fit=crop&q=80',
    bio: 'Kenji brings precision and absolute dedication to freshness, bridging modern European gastronomy with subtle East Asian botanicals.',
    specialty: 'Seafood and botanical infusions'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Clara Sterling',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    role: 'Fine Dining Critic',
    comment: 'An unmitigated triumph of flavor. The Truffle Burrata prepares your senses, but the Smoked Old Fashioned tableside display lingers as a theatrical, exquisite detail.'
  },
  {
    id: 'rev-2',
    author: 'Dr. Evelyn Ross',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    role: 'Gastronomy Enthusiast',
    comment: 'The level of craftsmanship is striking. Savor matches elegance with authentic, home-cooked warmth that invites you to stay and conversation to thrive.'
  },
  {
    id: 'rev-3',
    author: 'Julian Mercer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    role: 'Culinary Blogger',
    comment: 'Unbeatable service, sublime ribeye steak, and absolute fidelity to the cream and espresso design. Truly a majestic addition to the city’s restaurant tier!'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Sourcing the Sacred White Truffle',
    excerpt: 'Follow Chef Marco Pierre on his annual journey to the misty forests of Alba, Piedmont, finding nature’s culinary gold.',
    date: 'June 18, 2026',
    image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=600&auto=format&fit=crop&q=80',
    readTime: '5 min read'
  },
  {
    id: 'post-2',
    title: 'The Art of Tableside Smoke Infusion',
    excerpt: 'An inside look at our legendary Smoked Rosemary Old Fashioned, exploring wood selections and temperature dynamics.',
    date: 'May 24, 2026',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=80',
    readTime: '4 min read'
  }
];
