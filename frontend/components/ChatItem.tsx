
import React from 'react';
import { Sparkles } from 'lucide-react';

interface ChatItemProps {
  role: 'user' | 'model';
  text: string;
}

export const ChatItem: React.FC<ChatItemProps> = ({ role, text }) => {
  const isModel = role === 'model';

  return (
    <div className={`flex ${isModel ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2`}>
      <div className={`max-w-[85%] rounded-3xl p-5 ${
        isModel 
          ? 'bg-white border border-gray-100 shadow-sm text-gray-800' 
          : 'bg-black text-white shadow-lg'
      }`}>
        {isModel && (
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="w-3 h-3 text-black" />
            <span className="text-[9px] font-black uppercase tracking-widest">The Plug</span>
          </div>
        )}
        <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{text}</p>
      </div>
    </div>
  );
};
