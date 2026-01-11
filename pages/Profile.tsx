
import React from 'react';
import { Settings, LogOut, Shield, ChevronRight, User as UserIcon, Bell, CreditCard, Share2 } from 'lucide-react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  itemCount: number;
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, itemCount, onLogout }) => {
  return (
    <div className="py-10 animate-in fade-in duration-700 max-w-[1600px] mx-auto space-y-16">
      <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-12 border-b border-gray-100 pb-16">
        <div className="flex flex-col md:flex-row items-center md:items-center space-y-6 md:space-y-0 md:space-x-12">
          <div className="relative group">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-[4rem] md:rounded-[5rem] bg-gray-50 border-8 border-white shadow-2xl overflow-hidden ring-1 ring-[#85C83E]/20 group-hover:scale-105 transition-transform duration-500">
               {user.avatar ? (
                 <img src={user.avatar} className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center">
                   <UserIcon className="w-20 h-20 text-gray-200" />
                 </div>
               )}
            </div>
            <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-[#85C83E] rounded-3xl flex items-center justify-center border-4 border-white shadow-xl cursor-pointer hover:rotate-12 transition-all">
              <Share2 className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="text-center md:text-left space-y-3">
            <h3 className="font-serif font-bold text-5xl md:text-7xl leading-tight tracking-tight">{user.name}</h3>
            {/* Badges 'Archive Curator' and 'Gender Focused' removed per user request */}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          <div className="bg-white px-10 py-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center space-y-1 md:min-w-[180px]">
            <div className="font-serif font-bold text-4xl tracking-tighter text-[#85C83E]">{itemCount}</div>
            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Archives</div>
          </div>
          <div className="bg-white px-10 py-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center space-y-1 md:min-w-[180px]">
            <div className="font-serif font-bold text-4xl tracking-tighter text-[#85C83E]">0</div>
            <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Successful Swaps</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <div className="space-y-6">
          <h4 className="font-black text-[11px] text-gray-400 uppercase tracking-[0.4em] px-4 flex items-center space-x-3">
            <div className="w-1 h-1 bg-[#85C83E] rounded-full" />
            <span>Profile Essentials</span>
          </h4>
          <div className="bg-white rounded-[3rem] border border-gray-50 shadow-xl overflow-hidden">
            {[
              { label: 'Identity Details', icon: UserIcon },
              { label: 'Style Preferences', icon: Shield },
              { label: 'Public Portfolio', icon: Share2 },
            ].map((item, idx) => (
              <button key={idx} className="w-full text-left p-8 flex items-center justify-between border-b border-gray-50 last:border-0 hover:bg-[#F0F9E6] transition-colors group">
                <div className="flex items-center space-x-5">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-[#85C83E] group-hover:text-white transition-colors">
                    <item.icon className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                  </div>
                  <span className="text-[12px] font-black uppercase tracking-widest group-hover:text-[#85C83E] transition-colors">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#85C83E]" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-black text-[11px] text-gray-400 uppercase tracking-[0.4em] px-4 flex items-center space-x-3">
            <div className="w-1 h-1 bg-[#85C83E] rounded-full" />
            <span>Platform Access</span>
          </h4>
          <div className="bg-white rounded-[3rem] border border-gray-50 shadow-xl overflow-hidden">
            {[
              { label: 'Notifications', icon: Bell },
              { label: 'Subscriptions', icon: CreditCard },
              { label: 'System Settings', icon: Settings },
            ].map((item, idx) => (
              <button key={idx} className="w-full text-left p-8 flex items-center justify-between border-b border-gray-50 last:border-0 hover:bg-[#F0F9E6] transition-colors group">
                <div className="flex items-center space-x-5">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-[#85C83E] group-hover:text-white transition-colors">
                    <item.icon className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                  </div>
                  <span className="text-[12px] font-black uppercase tracking-widest group-hover:text-[#85C83E] transition-colors">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#85C83E]" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-black text-[11px] text-gray-400 uppercase tracking-[0.4em] px-4 flex items-center space-x-3">
            <div className="w-1 h-1 bg-red-500 rounded-full" />
            <span>Session Control</span>
          </h4>
          <button 
            onClick={onLogout}
            className="w-full h-full min-h-[16rem] bg-white rounded-[3rem] border border-gray-100 shadow-xl flex flex-col items-center justify-center space-y-6 hover:bg-red-50/30 transition-all group"
          >
            <div className="w-20 h-20 bg-red-50 rounded-[2rem] flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all">
              <LogOut className="w-8 h-8 text-red-500 group-hover:text-white transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-red-500">Sign Out</p>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Exit Curated Archive</p>
            </div>
          </button>
        </div>
      </div>

      <div className="pt-12 flex flex-col items-center space-y-4">
        <div className="w-12 h-12 bg-[#85C83E] rounded-2xl flex items-center justify-center shadow-lg transform rotate-6">
           <span className="text-white font-bold text-2xl">W</span>
        </div>
        <h5 className="font-brand text-3xl text-gray-400">The Wardrobe Plug</h5>
        <p className="text-[9px] font-black uppercase tracking-[1em] opacity-30">EST • 2025</p>
      </div>
    </div>
  );
};
