
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { ChatItem } from '../components/ChatItem';
import { getStylingAdvice } from '../services/geminiService';
import { ClothingItem } from '../types';

interface ChatsProps {
  wardrobe: ClothingItem[];
}

export const Chats: React.FC<ChatsProps> = ({ wardrobe }) => {
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await getStylingAdvice(userMsg, wardrobe);
    setMessages(prev => [...prev, { role: 'model', text: response || "My stylistic sensors are currently misaligned. Let's try that again." }]);
    setLoading(false);
  };

  return (
    <div className="h-[calc(100vh-16rem)] flex flex-col max-w-4xl mx-auto space-y-10">
      <div className="flex flex-col items-center text-center space-y-3 px-6">
        <h2 className="font-serif font-bold text-5xl tracking-tighter">The Stylist.</h2>
        <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.5em]">AI Concierge for your Archive</p>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-8 pb-10 scrollbar-hide px-4">
        {messages.length === 0 ? (
          <div className="py-20 flex flex-col items-center space-y-12">
            <div className="relative group">
               <div className="absolute inset-0 bg-[#85C83E] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
               <div className="relative w-32 h-32 bg-black rounded-[3rem] flex items-center justify-center shadow-3xl transform -rotate-6 group-hover:rotate-0 transition-all duration-700">
                  <Sparkles className="text-[#85C83E] w-14 h-14" />
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              {[
                "How should I style my oversized blazer for a dinner?",
                "Suggest a monochromatic look from my closet.",
                "What's trending in sustainable archive fashion?",
                "Help me pair my new silk shirt."
              ].map(q => (
                <button 
                  key={q}
                  onClick={() => setInput(q)}
                  className="p-8 bg-white border border-gray-100 rounded-[2.5rem] text-sm font-bold text-gray-600 hover:border-[#85C83E] hover:bg-[#F0F9E6] transition-all text-left flex items-center justify-between group/q"
                >
                  <span className="max-w-[80%]">{q}</span>
                  <ArrowRight className="w-4 h-4 text-[#85C83E] opacity-0 group-hover/q:opacity-100 translate-x-4 group-hover/q:translate-x-0 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => <ChatItem key={i} role={m.role} text={m.text} />)
        )}
        
        {loading && (
          <div className="flex items-center space-x-4 p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl w-fit animate-in slide-in-from-left-4">
            <div className="relative">
              <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
                <Loader2 className="w-5 h-5 animate-spin text-[#85C83E]" />
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-black block">The Plug is Thinking</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">Curating your style verdict...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="relative px-4 pb-4">
        <div className="relative group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your occasion or ask for a look..." 
            className="w-full h-24 bg-white border border-gray-200 rounded-[2.5rem] px-10 pr-28 focus:outline-none focus:ring-8 focus:ring-[#85C83E]/5 focus:border-[#85C83E] transition-all shadow-3xl font-medium text-lg placeholder:text-gray-300"
          />
          <button 
            type="submit"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 bg-black text-white rounded-3xl hover:bg-[#85C83E] hover:scale-105 active:scale-90 transition-all shadow-2xl flex items-center justify-center"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </form>
    </div>
  );
};
