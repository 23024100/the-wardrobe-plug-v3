import React from 'react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { Button } from '../components/Button';
import { COMMUNITY_ITEMS } from '../constants';
import { ClothingItem } from '../types';

interface ExploreProps {
  onAskStylist: () => void;
  onItemClick: (item: ClothingItem) => void;
}

export const Explore: React.FC<ExploreProps> = ({ onAskStylist, onItemClick }) => {
  const allItems = COMMUNITY_ITEMS.map((item, idx) => ({
    ...item,
    ratio: idx % 3 === 0 ? 'aspect-[3/4]' : idx % 3 === 1 ? 'aspect-[2/3]' : 'aspect-square'
  }));

  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden rounded-[4rem] bg-black h-[500px] md:h-[700px] flex items-center shadow-3xl group transition-all duration-700">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1539109132381-31a1b973b001?auto=format&fit=crop&w=1600&q=80" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-[3s] group-hover:scale-110" 
          alt="Feature"
        />
        
        <div className="relative z-20 px-10 md:px-24 space-y-10 max-w-4xl">
          <div className="space-y-4">
            <span className="text-[#85C83E] text-xs font-black tracking-[0.6em] uppercase block">Season Edit 25.0</span>
            <h2 className="text-white text-6xl md:text-9xl font-serif font-bold leading-[0.85] tracking-tighter italic">The <br/>Luxe Plug.</h2>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <Button 
              onClick={onAskStylist}
              className="h-20 px-12 text-[11px] shadow-2xl bg-[#85C83E] border-none"
              icon={<Sparkles className="w-4 h-4" />}
            >
              Consult The Plug
            </Button>
            <button className="flex items-center space-x-4 text-white/80 hover:text-[#85C83E] transition-all text-[11px] font-black uppercase tracking-[0.3em] group/btn">
              <span>View Archives</span>
              <div className="w-12 h-px bg-white/30 group-hover/btn:w-20 group-hover/btn:bg-[#85C83E] transition-all" />
              <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-2" />
            </button>
          </div>
        </div>
      </section>

      <section className="px-2">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-5xl md:text-7xl tracking-tighter">The Feed.</h3>
            <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.6em] ml-2">Global Archive Discoveries</p>
          </div>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-10 space-y-10">
          {allItems.map(item => (
            <div 
              key={item.id} 
              onClick={() => onItemClick(item)}
              className="break-inside-avoid group cursor-pointer animate-in fade-in duration-700"
            >
              <div className={`relative ${item.ratio} rounded-[3rem] overflow-hidden bg-white shadow-xl border border-gray-100 transition-all duration-700 group-hover:shadow-3xl group-hover:shadow-[#85C83E]/10 group-hover:-translate-y-4`}>
                <img 
                  src={item.imageUrl} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  alt={item.name}
                />
                <div className="absolute top-6 left-6 z-20">
                  <span className="bg-black/10 backdrop-blur-xl text-white border border-white/20 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 text-center backdrop-blur-[2px]">
                   <div className="w-16 h-16 bg-[#85C83E] rounded-full flex items-center justify-center shadow-2xl mb-6">
                      <Heart className="w-7 h-7 text-white fill-white" />
                   </div>
                   <p className="text-white font-serif font-bold text-2xl leading-tight mb-2 italic">"{item.name}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};