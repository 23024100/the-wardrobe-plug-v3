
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
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white rounded-t-[3rem] sm:rounded-[4rem] max-h-[92vh] overflow-hidden shadow-3xl animate-in slide-in-from-bottom-10 duration-500 flex flex-col">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-4 bg-black/10 backdrop-blur-xl text-white rounded-full hover:bg-black/20 transition-all border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {/* Carousel */}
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
                
                {/* Dots */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
                  {images.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${activeImage === idx ? 'w-8 bg-[#85C83E]' : 'w-1.5 bg-white/50'}`} 
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Details Section */}
          <div className="p-10 space-y-10">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#85C83E] mb-2">{item.category} • {item.gender}</p>
                  <h2 className="font-serif font-bold text-4xl leading-tight tracking-tight">{item.name}</h2>
                </div>
                <div className="flex space-x-3">
                   <button className="p-4 bg-gray-50 rounded-2xl hover:bg-[#F0F9E6] hover:text-[#85C83E] transition-all"><Heart className="w-5 h-5" /></button>
                   <button className="p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all"><Share2 className="w-5 h-5" /></button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-[#F0F9E6] text-[#85C83E] rounded-xl text-[10px] font-black uppercase tracking-widest border border-[#85C83E]/10">
                  {item.condition}
                </span>
                <span className="px-4 py-2 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-100">
                  {item.color}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-2 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#85C83E]" />
                <span>Archive Narrative</span>
              </h3>
              <p className="text-gray-600 font-medium leading-relaxed italic">
                "{item.description}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                 <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-2">Stylist Tags</h3>
                 <div className="flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="flex items-center space-x-1 text-[9px] font-black uppercase tracking-widest text-gray-400">
                        <Tag className="w-3 h-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-2">Archive Owner</h3>
                 <div className="flex items-center space-x-3">
                    <img src={item.ownerAvatar} className="w-10 h-10 rounded-full border-2 border-[#85C83E]/20" />
                    <span className="text-sm font-bold">{item.ownerName}</span>
                 </div>
              </div>
            </div>

            {/* Bottom Actions */}
            {onAction && (
              <div className="pt-6 border-t border-gray-50">
                <Button onClick={onAction} className="w-full h-18 text-xs">
                  {actionLabel || 'Request Style Swap'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
