
import React from 'react';
import { Home, Repeat, User as UserIcon, Pocket, Sparkles, Inbox } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (t: string) => void;
  hasNotifications?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'explore', icon: Home, label: 'Feed' },
    { id: 'wardrobe', icon: Pocket, label: 'Closet' },
    { id: 'swap', icon: Repeat, label: 'Swap' },
    { id: 'stylist', icon: Sparkles, label: 'The Plug' },
    { id: 'profile', icon: UserIcon, label: 'Me' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-24 bg-white/80 backdrop-blur-2xl border-t border-gray-100 flex items-center justify-around px-4 z-50 pb-6">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className={`flex flex-col items-center justify-center space-y-1.5 transition-all duration-500 group relative ${
            activeTab === id ? 'text-[#85C83E]' : 'text-gray-400'
          }`}
        >
          <div className={`p-2.5 rounded-2xl transition-all duration-500 ${
            activeTab === id ? 'bg-[#F0F9E6] scale-110 shadow-sm' : 'group-hover:bg-gray-50'
          }`}>
            <Icon className={`w-6 h-6 ${activeTab === id ? 'stroke-[2.5px]' : 'stroke-[2px]'}`} />
          </div>
          <span className={`text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
            activeTab === id ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-1'
          }`}>
            {label}
          </span>
          {activeTab === id && (
            <div className="absolute -bottom-2 w-1 h-1 bg-[#85C83E] rounded-full animate-pulse" />
          )}
        </button>
      ))}
    </nav>
  );
};

export const Header: React.FC<{ user?: User | null, onInboxClick?: () => void }> = ({ user, onInboxClick }) => (
  <header className="fixed top-0 left-0 right-0 h-20 bg-white/90 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-8 z-50">
    <div className="flex items-center space-x-3 group cursor-pointer">
      <div className="w-10 h-10 bg-[#85C83E] rounded-2xl flex items-center justify-center shadow-lg shadow-[#85C83E]/20 transform -rotate-2 group-hover:rotate-0 transition-all duration-500">
        <span className="text-white font-bold text-2xl">W</span>
      </div>
      <h1 className="font-brand text-4xl leading-none pt-1 tracking-wide text-gray-900">The Wardrobe Plug</h1>
    </div>
    
    <div className="flex items-center space-x-5">
      <button 
        onClick={onInboxClick}
        className="relative p-3 bg-gray-50 rounded-2xl hover:bg-[#F0F9E6] hover:text-[#85C83E] transition-all group"
      >
        <Inbox className="w-5 h-5 text-gray-400 group-hover:text-[#85C83E] transition-colors" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
      </button>

      <div className="w-11 h-11 rounded-2xl bg-gray-100 overflow-hidden ring-2 ring-[#85C83E]/10 shadow-sm hover:ring-[#85C83E] transition-all cursor-pointer">
        {user?.avatar ? (
          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-50">
            <UserIcon className="w-5 h-5 text-gray-300" />
          </div>
        )}
      </div>
    </div>
  </header>
);
