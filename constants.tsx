
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Essentials', image: 'https://picsum.photos/seed/essentials/600/400' },
  { id: '2', name: 'Accessories', image: 'https://picsum.photos/seed/accessories/600/400' },
  { id: '3', name: 'Lifestyle', image: 'https://picsum.photos/seed/lifestyle/600/400' },
  { id: '4', name: 'New Arrivals', image: 'https://picsum.photos/seed/new/600/400' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Minimalist Tote',
    description: 'Clean design crafted from recycled canvas.',
    price: 85.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/tote/800/1000',
    isPopular: true
  },
  {
    id: 'p2',
    name: 'Cotton Basic Tee',
    description: '100% organic cotton for everyday comfort.',
    price: 32.00,
    category: 'Essentials',
    image: 'https://picsum.photos/seed/tee/800/1000',
    isNew: true
  },
  {
    id: 'p3',
    name: 'Architectural Vase',
    description: 'Ceramic matte finish for modern interiors.',
    price: 120.00,
    category: 'Lifestyle',
    image: 'https://picsum.photos/seed/vase/800/1000'
  },
  {
    id: 'p4',
    name: 'Leather Card Holder',
    description: 'Slim profile, genuine leather.',
    price: 45.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/wallet/800/1000',
    isNew: true
  },
  {
    id: 'p5',
    name: 'Linen Bedding Set',
    description: 'Breathable linen for a cool night sleep.',
    price: 210.00,
    category: 'Lifestyle',
    image: 'https://picsum.photos/seed/bedding/800/1000',
    isPopular: true
  },
  {
    id: 'p6',
    name: 'Classic Chinos',
    description: 'Tailored fit for versatility.',
    price: 78.00,
    category: 'Essentials',
    image: 'https://picsum.photos/seed/pants/800/1000'
  },
  {
    id: 'p7',
    name: 'Silk Night Mask',
    description: 'Luxurious eye protection for deep rest.',
    price: 25.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/mask/800/1000'
  },
  {
    id: 'p8',
    name: 'Aromatic Candle',
    description: 'Sandalwood and cedar notes.',
    price: 42.00,
    category: 'Lifestyle',
    image: 'https://picsum.photos/seed/candle/800/1000',
    isNew: true
  },
];
