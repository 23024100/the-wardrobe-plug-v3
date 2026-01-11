
export type Category = 'Tops' | 'Bottoms' | 'Shoes' | 'Accessories' | 'Outerwear' | 'Dresses';
export type Gender = 'male' | 'female' | 'other';
export type Condition = 'Brand New' | 'Like New' | 'Good' | 'Fair';

export interface User {
  id: string;
  name: string;
  email: string;
  // Added password field for authentication flow to support Auth.tsx registration payload
  password?: string;
  avatar: string;
  gender: Gender;
}

export interface ClothingItem {
  id: string;
  name: string;
  description: string;
  condition: Condition;
  category: Category;
  imageUrl: string;
  images?: string[]; // Added to support carousel
  tags: string[];
  color: string;
  isPublic: boolean;
  gender: Gender;
  userId: string;
  ownerName?: string;
  ownerAvatar?: string;
}

export interface SwapRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  requestedItemId: string;
  offeredItemId: string;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: number;
}

export interface ChatMessage {
  id: string;
  swapId: string;
  senderId: string;
  text: string;
  timestamp: number;
}
