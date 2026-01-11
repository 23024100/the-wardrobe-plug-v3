
import React, { useState } from 'react';
import { Plus, Filter, Trash2, Globe, Lock } from 'lucide-react';
import { ClothingItem, Category } from '../types';
import { CATEGORIES } from '../constants';

interface WardrobeProps {
  items: ClothingItem[];
  onAddClick: () => void;
  onRemove: (id: string) => void;
  onItemClick: (item: ClothingItem) => void;
}

export const Wardrobe: React.FC<WardrobeProps> = ({ items, onAddClick, onRemove, onItemClick }) => {
  const [filterCategory, setFilterCategory] = useState<Category | 'All'>('All');

  const filteredItems = filterCategory === 'All' 
    ? items 
    : items.filter(item => item.category === filterCategory);

  return (
    <div className="space-y-16 animate-in fade-in duration-700 max-w-[1600px] mx-auto pb-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="space-y-3">
          <h2 className="font-serif font-bold text-6xl md:text-8xl tracking-tighter">Closet.</h2>
          <p className="text-[10px] md:text-xs font-black text-gray-400 uppercase tracking-[0.5em] ml-2">Digital Archive Management</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex bg-white p-1.5 rounded-2xl border border-gray-100 shadow-xl overflow-x-auto scrollbar-hide max-w-full">
            <button 
              onClick={() => setFilterCategory('All')}
              className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                filterCategory === 'All' ? 'bg-[#85C83E] text-white shadow-lg shadow-[#85C83E]/20' : 'bg-transparent text-gray-400 hover:text-[#85C83E]'
              }`}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  filterCategory === cat ? 'bg-[#85C83E] text-white shadow-lg shadow-[#85C83E]/20' : 'bg-transparent text-gray-400 hover:text-[#85C83E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <button 
            onClick={onAddClick}
            className="flex items-center space-x-3 px-8 h-16 rounded-[1.5rem] bg-[#85C83E] text-white shadow-2xl shadow-[#85C83E]/20 hover:scale-105 active:scale-95 transition-all group shrink-0"
          >
            <div className="bg-white/20 p-1 rounded-lg group-hover:bg-white/40 transition-colors">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-widest">Add Item</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8 md:gap-10">
        <button 
          onClick={onAddClick}
          className="aspect-[3/4] rounded-[3rem] border-4 border-dashed border-gray-100 flex flex-col items-center justify-center space-y-4 text-gray-200 hover:border-[#85C83E] hover:text-[#85C83E] hover:bg-[#F0F9E6] transition-all group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#F0F9E6]/30 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center group-hover:bg-[#85C83E] group-hover:text-white transition-all transform group-hover:rotate-12 group-hover:scale-110">
            <Plus className="w-8 h-8" />
          </div>
          <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.3em]">New Archive</span>
        </button>

        {filteredItems.map(item => (
          <div key={item.id} className="group relative animate-in fade-in slide-in-from-bottom-4 duration-500 cursor-pointer" onClick={() => onItemClick(item)}>
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden bg-white shadow-lg border border-gray-100 transition-all duration-500 group-hover:shadow-3xl group-hover:shadow-[#85C83E]/5 group-hover:-translate-y-2">
              <img src={item.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.name} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                   <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-widest text-[#85C83E]">
                     {item.isPublic ? <div className="flex items-center space-x-1"><Globe className="w-2.5 h-2.5" /><span>Public</span></div> : <div className="flex items-center space-x-1"><Lock className="w-2.5 h-2.5" /><span>Private</span></div>}
                   </div>
                   <button 
                    onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}
                    className="p-3 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-colors shadow-xl"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>
                </div>
                <div className="space-y-2">
                  <p className="text-[#85C83E] text-[10px] font-black uppercase tracking-widest bg-white/90 backdrop-blur rounded-lg px-3 py-1 inline-block">{item.condition}</p>
                  <p className="text-white font-serif font-bold text-xl leading-tight">{item.name}</p>
                </div>
              </div>
            </div>
            <div className="mt-5 px-3">
              <h4 className="font-serif font-bold text-lg text-gray-800 line-clamp-1 group-hover:text-[#85C83E] transition-colors">{item.name}</h4>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">{item.category} • {item.color}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
