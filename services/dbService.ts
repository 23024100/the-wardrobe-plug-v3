
import { User, ClothingItem, SwapRequest, ChatMessage, Gender } from '../types';
import { COMMUNITY_ITEMS } from '../constants';

const USERS_KEY = 'wp_users';
const CURRENT_USER_KEY = 'wp_current_user';
const WARDROBE_KEY = 'wp_wardrobe';
const SWAPS_KEY = 'wp_swaps';
const MESSAGES_KEY = 'wp_messages';

export const db = {
  // Auth
  getUsers: (): User[] => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  saveUser: (user: User) => {
    const users = db.getUsers();
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  },
  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  },
  setCurrentUser: (user: User | null) => {
    if (user) localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Wardrobe
  getWardrobe: (userId: string): ClothingItem[] => {
    const allItems: ClothingItem[] = JSON.parse(localStorage.getItem(WARDROBE_KEY) || '[]');
    return allItems.filter(item => item.userId === userId);
  },
  addItem: (item: ClothingItem) => {
    const allItems = JSON.parse(localStorage.getItem(WARDROBE_KEY) || '[]');
    localStorage.setItem(WARDROBE_KEY, JSON.stringify([item, ...allItems]));
  },
  removeItem: (itemId: string) => {
    const allItems: ClothingItem[] = JSON.parse(localStorage.getItem(WARDROBE_KEY) || '[]');
    localStorage.setItem(WARDROBE_KEY, JSON.stringify(allItems.filter(i => i.id !== itemId)));
  },

  // Swap Feed
  getSwapFeed: (userGender: Gender): ClothingItem[] => {
    const user = db.getCurrentUser();
    const myWardrobe = user ? db.getWardrobe(user.id) : [];
    const myItemIds = new Set(myWardrobe.map(i => i.id));
    
    // Combine community and local public items
    const localItems: ClothingItem[] = JSON.parse(localStorage.getItem(WARDROBE_KEY) || '[]');
    const publicItems = [...COMMUNITY_ITEMS, ...localItems.filter(i => i.isPublic && !myItemIds.has(i.id))];

    return publicItems.filter(item => {
      if (userGender === 'other') return true;
      return item.gender === userGender;
    });
  },

  // Swap Logic
  createSwapRequest: (req: Omit<SwapRequest, 'id' | 'timestamp' | 'status'>) => {
    const swaps: SwapRequest[] = JSON.parse(localStorage.getItem(SWAPS_KEY) || '[]');
    const newReq: SwapRequest = {
      ...req,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      status: 'pending'
    };
    localStorage.setItem(SWAPS_KEY, JSON.stringify([newReq, ...swaps]));
    return newReq;
  },
  getInbox: (userId: string): SwapRequest[] => {
    const swaps: SwapRequest[] = JSON.parse(localStorage.getItem(SWAPS_KEY) || '[]');
    return swaps.filter(s => s.toUserId === userId);
  },
  updateSwapStatus: (swapId: string, status: 'accepted' | 'declined') => {
    const swaps: SwapRequest[] = JSON.parse(localStorage.getItem(SWAPS_KEY) || '[]');
    const updated = swaps.map(s => s.id === swapId ? { ...s, status } : s);
    localStorage.setItem(SWAPS_KEY, JSON.stringify(updated));
  },

  // Messaging
  getMessages: (swapId: string): ChatMessage[] => {
    const msgs: ChatMessage[] = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
    return msgs.filter(m => m.swapId === swapId);
  },
  sendMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const msgs: ChatMessage[] = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
    const newMsg: ChatMessage = { ...msg, id: Date.now().toString(), timestamp: Date.now() };
    localStorage.setItem(MESSAGES_KEY, JSON.stringify([...msgs, newMsg]));
    return newMsg;
  }
};
