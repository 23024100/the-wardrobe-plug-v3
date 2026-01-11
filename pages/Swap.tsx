
import React, { useState, useEffect } from 'react';
import { X, Heart, Check, ArrowLeft, Info, Lock, Loader2 } from 'lucide-react';
import { ClothingItem, User } from '../types';
import { api } from '../services/apiService';

interface SwapProps {
  wardrobe: ClothingItem[];
  user: User;
  onDetailClick: (item: ClothingItem) => void;
}

export const Swap: React.FC<SwapProps> = ({ wardrobe, user, onDetailClick }) => {
  const [feed, setFeed] = useState<ClothingItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isSelecting, setIsSelecting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeed();
  }, [user]);

  const loadFeed = async () => {
    setLoading(true);
    try {
      const data = await api.getSwapFeed(user.gender, user.id || (user as any)._id);
      setFeed(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const item = feed[currentIdx];

  const handlePass = () => {
    if (feed.length === 0) return;
    setCurrentIdx((prev) => (prev + 1) % feed.length);
  };

  const finalizeSwap = async (myOfferedItem: ClothingItem) => {
    try {
      await api.createSwapRequest({
        fromUserId: user.id || (user as any)._id,
        toUserId: item.userId,
        requestedItemId: item.id || (item as any)._id,
        offeredItemId: myOfferedItem.id || (myOfferedItem as any)._id
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setIsSelecting(false);
        handlePass();
      }, 2000);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="h-[70vh] flex flex-col items-center justify-center space-y-4">
      <Loader2 className="w-10 h-10 animate-spin text-[#85C83E]" />
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Curating Swap Feed...</p>
    </div>
  );

  if (feed.length === 0) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center text-center p-8 space-y-4 max-w-lg mx-auto">
        <div className="w-20 h-20 bg-[#F0F9E6] rounded-[2rem] flex items-center justify-center text-[#85C83E]">
          <Info className="w-10 h-10" />
        </div>
        <h3 className="font-serif font-bold text-2xl">No items found</h3>
        <p className="text-gray-400 text-sm max-w-xs uppercase tracking-widest text-[10px] font-black">Adjust your gender preferences or check back later.</p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-14rem)] max-w-xl mx-auto relative animate-fade-in">
      {!isSelecting ? (
        <div className="relative h-full flex flex-col">
          <div 
            onClick={() => onDetailClick(item)}
            className="flex-1 relative bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border border-gray-100 mb-20 group cursor-pointer"
          >
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img src={item.imageUrl} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Item" />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
            
            <div className="absolute top-8 left-8 right-8 flex justify-between items-start text-white">
              <div className="flex items-center space-x-3">
                <img src={item.ownerAvatar} className="w-10 h-10 rounded-full border-2 border-[#85C83E]/40" />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest opacity-70">Curator</p>
                  <p className="font-serif font-bold text-lg leading-tight">{item.ownerName}</p>
                </div>
              </div>
              <div className="px-4 py-2 bg-black/20 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-[9px] font-black uppercase tracking-widest text-[#85C83E]">{item.condition}</p>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 right-8 text-white space-y-3">
              <h2 className="font-serif font-bold text-4xl leading-tight">{item.name}</h2>
              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-black uppercase tracking-widest bg-[#85C83E]/20 text-white px-3 py-1.5 rounded-xl border border-[#85C83E]/30 backdrop-blur-sm">{item.category}</span>
                <span className="text-[9px] font-black uppercase tracking-widest bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 backdrop-blur-sm">#{item.color}</span>
              </div>
            </div>

            <div className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 hover:bg-[#85C83E]/20 transition-all shadow-xl">
              <Info className="w-5 h-5" />
            </div>
          </div>

          <div className="absolute -bottom-10 left-0 right-0 flex justify-center items-center space-x-8">
            <button onClick={handlePass} className="w-16 h-16 bg-white rounded-[1.5rem] flex items-center justify-center shadow-xl text-gray-400 hover:text-red-500 transition-all active:scale-90 border border-gray-100">
              <X className="w-8 h-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setIsSelecting(true); }} className="w-20 h-20 bg-[#85C83E] rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-[#85C83E]/30 text-white hover:scale-105 active:scale-90 transition-all">
              <Heart className="w-10 h-10 fill-white stroke-white" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] p-8 h-full flex flex-col shadow-2xl border border-gray-100 animate-in slide-in-from-bottom-10">
          {success ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 bg-[#85C83E] rounded-full flex items-center justify-center text-white animate-bounce">
                <Check className="w-10 h-10 stroke-[4px]" />
              </div>
              <h3 className="font-serif font-bold text-3xl">Swap Requested!</h3>
              <p className="text-gray-400 text-sm">{item.ownerName.split(' ')[0]} will be notified.</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-8">
                <button onClick={() => setIsSelecting(false)} className="p-3 hover:bg-[#F0F9E6] rounded-2xl transition-colors">
                  <ArrowLeft className="w-5 h-5 text-[#85C83E]" />
                </button>
                <h3 className="font-serif font-bold text-xl">Offer an Item</h3>
                <div className="w-10" />
              </div>
              
              {wardrobe.filter(i => i.isPublic).length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                    <Lock className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                    You need to make items <span className="text-[#85C83E]">Public</span> to swap them.
                  </p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-4 pb-4 scrollbar-hide">
                  {wardrobe.filter(i => i.isPublic).map(myI => (
                    <button key={myI.id} onClick={() => finalizeSwap(myI)} className="group relative text-left">
                      <div className="aspect-square rounded-[2rem] overflow-hidden bg-gray-50 border-2 border-transparent group-hover:border-[#85C83E] transition-all shadow-sm">
                        <img src={myI.imageUrl} className="w-full h-full object-cover" />
                      </div>
                      <p className="mt-2 text-[9px] font-black uppercase text-center tracking-widest text-gray-400 group-hover:text-[#85C83E]">{myI.name}</p>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
