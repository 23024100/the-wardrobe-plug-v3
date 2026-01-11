
import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Share2, ShieldCheck, Tag } from 'lucide-react';
import { ClothingItem } from '../types';
import { Button } from './Button';

interface ItemDetailModalProps {
  item: ClothingItem;
  onClose: () => void;
  onAction?: () => void;
  actionLabel?: string;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ item, onClose, onAction, actionLabel }) => {
  const [activeImage, setActiveImage] = useState(0);
  const images = item.images && item.images.length > 0 ? item.images : [item.imageUrl];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-t-[3rem] sm:rounded-[4rem] max-h-[92vh] overflow-hidden shadow-3xl animate-in slide-in-from-bottom-10 duration-500 flex flex-col">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-4 bg-black/10 backdrop-blur-xl text-white rounded-full hover:bg-black/20 transition-all border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="relative aspect-[4/5] sm:aspect-square bg-gray-100 group">
            <img 
              src={images[activeImage]} 
              className="w-full h-full object-cover transition-opacity duration-500" 
              alt={item.name} 
            />
            {images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-lg text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-white/40"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/20 backdrop-blur-lg text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-white/40"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
          <div className="p-10 space-y-10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#85C83E] mb-2">{item.category} • {item.gender}</p>
              <h2 className="font-serif font-bold text-4xl leading-tight tracking-tight">{item.name}</h2>
            </div>
            <p className="text-gray-600 font-medium leading-relaxed italic">"{item.description}"</p>
            {onAction && <Button onClick={onAction} className="w-full h-18 text-xs">{actionLabel || 'Request Style Swap'}</Button>}
          </div>
        </div>
      </div>
    </div>
  );
};
