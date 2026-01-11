
import { User, ClothingItem, SwapRequest, ChatMessage, Gender } from '../types';

// In a real environment, this might be 'https://your-app.com/api' or similar.
const API_BASE = 'https://the-wardrobe-plug-v3.vercel.app/api';

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    try {
      const err = await res.json();
      throw new Error(err.error || `Request failed with status ${res.status}`);
    } catch (e) {
      throw new Error(`Request failed with status ${res.status}`);
    }
  }
  return res.json();
};

export const api = {
  // Auth
  register: (userData: Partial<User>) => 
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    }).then(handleResponse),

  login: (credentials: { email: string; password?: string }) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    }).then(handleResponse),

  // Wardrobe
  getWardrobe: (userId: string): Promise<ClothingItem[]> =>
    fetch(`${API_BASE}/items/${userId}`).then(handleResponse),

  addItem: (item: Partial<ClothingItem>) =>
    fetch(`${API_BASE}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    }).then(handleResponse),

  removeItem: (itemId: string) =>
    fetch(`${API_BASE}/items/${itemId}`, { method: 'DELETE' }).then(handleResponse),

  // Swap Feed
  getSwapFeed: (userGender: Gender, userId: string): Promise<ClothingItem[]> =>
    fetch(`${API_BASE}/swaps/feed?gender=${userGender}&userId=${userId}`).then(handleResponse),

  // Swap Logic
  createSwapRequest: (req: Partial<SwapRequest>) =>
    fetch(`${API_BASE}/swaps/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req)
    }).then(handleResponse),

  getInbox: (userId: string): Promise<SwapRequest[]> =>
    fetch(`${API_BASE}/swaps/inbox/${userId}`).then(handleResponse),

  updateSwapStatus: (swapId: string, status: 'accepted' | 'declined') =>
    fetch(`${API_BASE}/swaps/${swapId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    }).then(handleResponse),

  // Messaging
  getMessages: (swapId: string): Promise<ChatMessage[]> =>
    fetch(`${API_BASE}/messages/${swapId}`).then(handleResponse),

  sendMessage: (msg: Partial<ChatMessage>) =>
    fetch(`${API_BASE}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg)
    }).then(handleResponse)
};
