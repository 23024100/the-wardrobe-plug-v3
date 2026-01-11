
import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, Repeat, Check, X, Clock, User as UserIcon, ChevronRight, Inbox as InboxIcon, Loader2 } from 'lucide-react';
import { api } from '../services/apiService';
import { SwapRequest, ChatMessage, User } from '../types';

interface InboxProps {
  user: User;
}

export const Inbox: React.FC<InboxProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'messages'>('requests');
  const [requests, setRequests] = useState<SwapRequest[]>([]);
  const [activeSwap, setActiveSwap] = useState<SwapRequest | null>(null);
  const [msgInput, setMsgInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = user.id || (user as any)._id;

  useEffect(() => {
    loadInbox();
  }, [user]);

  const loadInbox = async () => {
    setLoading(true);
    try {
      const data = await api.getInbox(userId);
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeSwap) {
      const loadMessages = async () => {
        try {
          const data = await api.getMessages(activeSwap.id || (activeSwap as any)._id);
          setMessages(data);
        } catch (err) { console.error(err); }
      };
      loadMessages();
      const interval = setInterval(loadMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [activeSwap]);

  const handleStatus = async (swapId: string, status: 'accepted' | 'declined') => {
    try {
      await api.updateSwapStatus(swapId, status);
      loadInbox();
      if (status === 'declined' && activeSwap?.id === swapId) setActiveSwap(null);
    } catch (err) { console.error(err); }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSwap || !msgInput.trim()) return;
    
    try {
      await api.sendMessage({
        swapId: activeSwap.id || (activeSwap as any)._id,
        senderId: userId,
        text: msgInput.trim()
      });
      setMsgInput('');
      const data = await api.getMessages(activeSwap.id || (activeSwap as any)._id);
      setMessages(data);
    } catch (err) { console.error(err); }
  };

  const activeChats = requests.filter(r => r.status === 'accepted');

  return (
    <div className="h-[calc(100vh-14rem)] md:flex md:space-x-12 animate-in fade-in duration-500 pb-10">
      <div className={`flex-shrink-0 md:w-[400px] flex flex-col space-y-8 ${activeSwap ? 'hidden md:flex' : 'flex'}`}>
        <div className="space-y-2">
          <h2 className="font-serif font-bold text-6xl tracking-tighter">Inbox.</h2>
          <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.5em] ml-2">Communications Hub</p>
        </div>

        <div className="flex p-1.5 bg-gray-100 rounded-[2rem]">
          <button 
            onClick={() => setActiveTab('requests')} 
            className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'requests' ? 'bg-white text-black shadow-xl ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Requests
          </button>
          <button 
            onClick={() => setActiveTab('messages')} 
            className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'messages' ? 'bg-white text-black shadow-xl ring-1 ring-black/5' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Dialogues
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 scrollbar-hide pr-2">
          {loading ? (
            <div className="flex justify-center py-20"><Loader2 className="animate-spin text-[#85C83E]" /></div>
          ) : activeTab === 'requests' ? (
            requests.filter(r => r.status === 'pending').length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-gray-300 space-y-6 border-4 border-dashed border-gray-50 rounded-[3rem] bg-white/50">
                <Clock className="w-12 h-12 stroke-[1px]" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em]">Queue is clear</p>
              </div>
            ) : (
              requests.filter(r => r.status === 'pending').map(req => (
                <button 
                  key={req.id || (req as any)._id} 
                  onClick={() => setActiveSwap(req)}
                  className={`w-full text-left bg-white rounded-[2.5rem] p-8 border-2 transition-all group ${activeSwap?.id === req.id ? 'border-black shadow-2xl ring-8 ring-black/5' : 'border-gray-50 shadow-sm hover:border-gray-200'}`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-black text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em]">New proposal</span>
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{new Date(req.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center space-x-5">
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#85C83E] group-hover:text-white transition-colors">
                       <Repeat className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">Archive Trade Request</p>
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Pending approval</p>
                    </div>
                  </div>
                </button>
              ))
            )
          ) : (
            activeChats.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-gray-300 space-y-6 border-4 border-dashed border-gray-50 rounded-[3rem] bg-white/50">
                <MessageSquare className="w-12 h-12 stroke-[1px]" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em]">No active dialogues</p>
              </div>
            ) : (
              activeChats.map(chat => (
                <button 
                  key={chat.id || (chat as any)._id} 
                  onClick={() => setActiveSwap(chat)} 
                  className={`w-full text-left bg-white rounded-[2.5rem] p-8 border-2 transition-all flex items-center space-x-6 group ${activeSwap?.id === (chat.id || (chat as any)._id) ? 'border-black shadow-2xl ring-8 ring-black/5' : 'border-gray-50 shadow-sm hover:border-gray-200'}`}
                >
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-black group-hover:text-white transition-all">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif font-bold text-xl truncate">Style Dialogue</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">Archive coordination</p>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-gray-200 transition-transform group-hover:translate-x-2 ${activeSwap?.id === (chat.id || (chat as any)._id) ? 'text-black' : ''}`} />
                </button>
              ))
            )
          )}
        </div>
      </div>

      <div className={`flex-1 bg-white rounded-[4rem] border border-gray-100 shadow-3xl flex flex-col overflow-hidden relative ${!activeSwap ? 'hidden md:flex items-center justify-center bg-gray-50/20' : 'flex'}`}>
        {activeSwap ? (
          <div className="flex flex-col h-full animate-in slide-in-from-right-10 duration-700">
            <div className="px-12 py-10 border-b border-gray-50 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center space-x-6">
                <button onClick={() => setActiveSwap(null)} className="md:hidden p-3 hover:bg-gray-100 rounded-2xl transition-colors"><ChevronRight className="w-6 h-6 rotate-180" /></button>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-3xl">Dialogue Hub</h3>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">Channel ID: {activeSwap.id || (activeSwap as any)._id}</p>
                </div>
              </div>
              
              {activeSwap.status === 'pending' && (
                <div className="flex space-x-4">
                  <button onClick={() => handleStatus(activeSwap.id || (activeSwap as any)._id, 'accepted')} className="px-10 h-14 bg-black text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center space-x-3 shadow-2xl hover:scale-105 transition-all">
                    <Check className="w-4 h-4" /> <span>Accept Swap</span>
                  </button>
                  <button onClick={() => handleStatus(activeSwap.id || (activeSwap as any)._id, 'declined')} className="w-14 h-14 bg-white border border-gray-100 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-50 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {activeSwap.status === 'accepted' ? (
              <>
                <div className="flex-1 overflow-y-auto p-12 space-y-8 scrollbar-hide">
                  {messages.map((m) => (
                    <div key={m.id || (m as any)._id} className={`flex ${m.senderId === userId ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[75%] rounded-[2.5rem] px-8 py-6 shadow-sm ${m.senderId === userId ? 'bg-black text-white shadow-2xl' : 'bg-gray-50 border border-gray-100 text-black'}`}>
                        <p className="text-base font-medium leading-relaxed">{m.text}</p>
                        <p className={`text-[9px] font-black mt-4 uppercase opacity-40 ${m.senderId === userId ? 'text-white' : 'text-black'}`}>
                          {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="p-12 pt-0 relative mt-auto">
                  <div className="relative group">
                    <input 
                      value={msgInput}
                      onChange={e => setMsgInput(e.target.value)}
                      className="w-full h-24 bg-gray-50 border-2 border-transparent rounded-[2.5rem] px-10 pr-32 focus:bg-white focus:border-black transition-all shadow-inner font-medium text-lg" 
                      placeholder="Coordinate exchange details..."
                    />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 h-16 w-16 bg-black text-white rounded-3xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-2xl">
                      <Send className="w-6 h-6" />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-20 text-center space-y-10">
                <div className="relative">
                  <div className="w-48 h-48 md:w-64 md:h-64 bg-gray-50 rounded-[5rem] flex items-center justify-center border-8 border-white shadow-3xl transform -rotate-3 hover:rotate-0 transition-transform duration-700">
                    <Repeat className="w-20 h-20 text-[#85C83E]" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-black rounded-[2rem] flex items-center justify-center text-white border-8 border-white shadow-2xl animate-bounce">
                    <Repeat className="w-8 h-8" />
                  </div>
                </div>
                <div className="space-y-4 max-w-lg">
                  <h4 className="font-serif font-bold text-4xl leading-tight tracking-tight text-gray-900">Unlock Curated Dialogue</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-medium">An archive proposal has been submitted. Review the trade details. Upon acceptance, a secure coordination channel will manifest.</p>
                </div>
                <div className="flex space-x-6 pt-6">
                   <button onClick={() => handleStatus(activeSwap.id || (activeSwap as any)._id, 'accepted')} className="px-16 h-20 bg-black text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl hover:scale-105 active:scale-95 transition-all">Accept Proposal</button>
                   <button onClick={() => handleStatus(activeSwap.id || (activeSwap as any)._id, 'declined')} className="px-16 h-20 bg-white border border-gray-100 text-gray-400 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] hover:text-red-500 hover:border-red-100 transition-all">Decline</button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center space-y-8 p-20 opacity-20 group">
             <div className="w-40 h-40 bg-white rounded-[5rem] flex items-center justify-center mx-auto shadow-sm border border-gray-50 transition-transform group-hover:scale-110 duration-1000">
               <InboxIcon className="w-16 h-16 text-gray-100" />
             </div>
             <div className="space-y-2">
               <p className="text-[12px] font-black uppercase tracking-[1em] text-gray-400">Select Communication</p>
               <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Awaiting interaction</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
