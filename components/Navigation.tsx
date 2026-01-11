
import React from 'react';
import { Home, Search, Repeat, User, Pocket } from 'lucide-react';

interface NavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TopBar: React.FC = () => (
  <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-50">
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-xl">W</span>
      </div>
      <h1 className="font-serif font-bold text-xl tracking-tight">The Wardrobe Plug</h1>
    </div>
    <div className="flex items-center space-x-4">
      <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden ring-2 ring-gray-50">
        <img src="https://i.pravatar.cc/150?u=me" alt="Profile" />
      </div>
    </div>
  </header>
);

export const BottomNav: React.FC<NavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Feed' },
    { id: 'closet', icon: Pocket, label: 'Closet' },
    { id: 'swap', icon: Repeat, label: 'Swap' },
    { id: 'stylist', icon: Search, label: 'Stylist' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex items-center justify-around px-2 z-50 pb-2">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className={`flex flex-col items-center justify-center space-y-1 transition-all duration-200 group ${
            activeTab === id ? 'text-black' : 'text-gray-400'
          }`}
        >
          <div className={`p-1 rounded-xl transition-colors ${activeTab === id ? 'bg-gray-50' : ''}`}>
            <Icon className={`w-6 h-6 ${activeTab === id ? 'stroke-[2.5px]' : 'stroke-[2px]'}`} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.1em]">{label}</span>
        </button>
      ))}
    </nav>
  );
};
