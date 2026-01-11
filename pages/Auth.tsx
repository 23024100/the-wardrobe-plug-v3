
import React, { useState } from 'react';
import { Camera, ArrowRight, Loader2, Check, User as UserIcon } from 'lucide-react';
import { Button } from '../components/Button';
import { api } from '../services/apiService';
import { User, Gender } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [step, setStep] = useState(1); 
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('other');
  const [avatar, setAvatar] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePfpUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const user = await api.login({ email, password });
        onLogin(user);
      } else {
        setStep(2);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFinalize = async () => {
    setLoading(true);
    try {
      const newUser = await api.register({
        name: name || 'Anonymous',
        email,
        password,
        avatar: avatar || '',
        gender
      });
      onLogin(newUser);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (step === 2) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center px-8 py-12 animate-in slide-in-from-right-10 duration-500">
        <div className="max-w-md w-full mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="font-serif font-bold text-4xl">Complete Your Profile</h2>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Personalize your swap identity</p>
          </div>

          <div className="flex flex-col items-center space-y-8">
            <label className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-[2.5rem] bg-gray-50 border-4 border-gray-100 overflow-hidden flex items-center justify-center shadow-inner">
                {avatar ? <img src={avatar} className="w-full h-full object-cover" /> : <UserIcon className="w-12 h-12 text-gray-200" />}
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#85C83E] rounded-2xl flex items-center justify-center border-4 border-white shadow-xl group-hover:scale-110 transition-transform">
                <Camera className="w-4 h-4 text-white" />
              </div>
              <input type="file" className="hidden" onChange={handlePfpUpload} accept="image/*" />
            </label>

            <div className="w-full space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Display Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your Name" 
                  className="w-full h-16 bg-gray-50 rounded-2xl px-6 border border-transparent focus:bg-white focus:border-[#85C83E] transition-all font-bold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">I am looking for...</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['male', 'female', 'other'] as Gender[]).map(g => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${gender === g ? 'bg-[#85C83E] text-white border-[#85C83E] shadow-lg shadow-[#85C83E]/20' : 'bg-white text-gray-400 border-gray-100 hover:border-[#85C83E]/10'}`}
                    >
                      {g === 'other' ? 'All' : g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button onClick={handleFinalize} className="w-full h-16" disabled={loading} icon={loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Check className="w-4 h-4" />}>
              Finish Setup
            </Button>
            {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">{error}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center px-8 py-12 animate-in fade-in duration-700">
      <div className="max-w-md w-full mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-[#85C83E] rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-[#85C83E]/20">
            <span className="text-white font-bold text-4xl">W</span>
          </div>
          <div className="space-y-1">
            <h1 className="font-brand text-6xl tracking-tight text-gray-900">The Wardrobe Plug</h1>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.4em]">Community Style Swap</p>
          </div>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" 
                className="w-full h-16 bg-gray-50 rounded-2xl px-6 border border-transparent focus:bg-white focus:border-[#85C83E] transition-all font-medium"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full h-16 bg-gray-50 rounded-2xl px-6 border border-transparent focus:bg-white focus:border-[#85C83E] transition-all font-medium"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center">{error}</p>}

          <Button type="submit" className="w-full h-16" disabled={loading} icon={loading ? <Loader2 className="animate-spin w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}>
            {isLogin ? 'Enter The Plug' : 'Join The Community'}
          </Button>
        </form>

        <button onClick={() => setIsLogin(!isLogin)} className="w-full text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#85C83E]">
          {isLogin ? "New here? Create account" : "Member? Sign In"}
        </button>
      </div>
    </div>
  );
};
