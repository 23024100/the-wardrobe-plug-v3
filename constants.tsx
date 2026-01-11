
import { Category, ClothingItem, Gender, Condition } from './types';

export const INITIAL_ITEMS: ClothingItem[] = [];

export const COMMUNITY_ITEMS: ClothingItem[] = [
  {
    id: 'c1',
    name: 'Oversized Silk Shirt',
    description: 'Beautiful 100% silk shirt with a relaxed fit. The fabric has a subtle sheen that catches the light perfectly. Ideal for high-end casual wear or layering under a structured blazer.',
    condition: 'Like New',
    category: 'Tops',
    gender: 'female',
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589156206699-448ff8011961?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['silk', 'chic', 'minimalist'],
    color: 'Cream',
    isPublic: true,
    userId: 'user_sarah',
    ownerName: 'Sarah J.',
    ownerAvatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 'c2',
    name: 'Vintage Denim Jacket',
    description: 'Rugged vintage wash denim from the late 90s. Perfectly worn in with natural distressing. A timeless staple for any wardrobe archive.',
    condition: 'Good',
    category: 'Outerwear',
    gender: 'male',
    imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['denim', 'retro', 'streetwear'],
    color: 'Blue',
    isPublic: true,
    userId: 'user_marcus',
    ownerName: 'Marcus L.',
    ownerAvatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    id: 'c3',
    name: 'Floral Summer Dress',
    description: 'Lightweight and airy floral pattern. Perfect for garden parties or brunch. The smocked back ensures a comfortable fit for various body types.',
    condition: 'Brand New',
    category: 'Dresses',
    gender: 'female',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-0c21db705f81?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1515886657613-0c21db705f81?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['summer', 'floral', 'elegant'],
    color: 'Yellow',
    isPublic: true,
    userId: 'user_elena',
    ownerName: 'Elena R.',
    ownerAvatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

export const CATEGORIES: Category[] = ['Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Accessories', 'Dresses'];
export const CONDITIONS: Condition[] = ['Brand New', 'Like New', 'Good', 'Fair'];
