
import React from 'react';
import { Trash2 } from 'lucide-react';
import { ClothingItem } from '../types';

interface ClothingCardProps {
  item: ClothingItem;
  onRemove?: (id: string) => void;
  onClick?: () => void;
}

export const ClothingCard: React.FC<ClothingCardProps> = ({ item, onRemove, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative group bg-white rounded-3xl p-3 shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-50 mb-3 relative">
        <img src={item.imageUrl} className="w-full h-full object-cover" alt={item.name} />
        {onRemove && (
          <button 
            onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}
            className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-xl text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      <h4 className="font-bold text-sm px-1 truncate">{item.name}</h4>
      <div className="flex flex-wrap gap-1 mt-2 px-1">
        {item.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-[9px] font-black uppercase tracking-tighter bg-gray-50 px-2 py-1 rounded-md text-gray-400">#{tag}</span>
        ))}
      </div>
    </div>
  );
};
