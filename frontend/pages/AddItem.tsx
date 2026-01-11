
import React, { useState } from 'react';
import { Camera, Loader2, ArrowLeft, Check, Globe, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { analyzeClothingImage } from '../services/geminiService';
import { api } from '../services/apiService';
import { ClothingItem, Category, Condition, Gender, User } from '../types';
import { CATEGORIES, CONDITIONS } from '../constants';

interface AddItemProps {
  user: User;
  onBack: () => void;
  onAdded: (item: ClothingItem) => void;
}

export const AddItem: React.FC<AddItemProps> = ({ user, onBack, onAdded }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Tops' as Category,
    condition: 'Good' as Condition,
    isPublic: true,
    gender: 'other' as Gender,
    imageUrl: ''
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      const analysis = await analyzeClothingImage(base64);
      setFormData(prev => ({
        ...prev,
        imageUrl: base64,
        name: analysis?.name || prev.name,
        category: (analysis?.category as Category) || prev.category,
      }));
      setIsAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    const payload = {
      name: formData.name,
      description: formData.description,
      category: formData.category,
      condition: formData.condition,
      isPublic: formData.isPublic,
      gender: formData.gender,
      imageUrl: formData.imageUrl,
      userId: user.id || (user as any)._id,
      tags: [],
      color: 'Standard',
      ownerName: user.name,
      ownerAvatar: user.avatar
    };
    
    const addedItem = await api.addItem(payload);
    onAdded(addedItem as ClothingItem);
    setSuccess(true);
    setTimeout(onBack, 1500);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 pb-24 animate-in slide-in-from-bottom-10 duration-500">
      <div className="max-w-md mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-3 bg-white rounded-2xl shadow-sm border border-gray-100"><ArrowLeft className="w-5 h-5" /></button>
          <h2 className="font-serif font-bold text-2xl">Add New Item</h2>
          <div className="w-10" />
        </div>

        {success ? (
          <div className="text-center py-20 space-y-4">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto animate-bounce"><Check className="w-10 h-10" /></div>
            <h3 className="font-serif font-bold text-3xl">Added to Closet</h3>
          </div>
        ) : (
          <div className="space-y-6 pb-10">
            <div className="relative group">
              <label className="block w-full aspect-square rounded-[3rem] bg-white border-2 border-dashed border-gray-200 overflow-hidden cursor-pointer hover:border-black transition-all relative">
                {formData.imageUrl ? (
                  <img src={formData.imageUrl} className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3">
                    {isAnalyzing ? <Loader2 className="w-10 h-10 animate-spin text-black" /> : <Camera className="w-8 h-8 text-gray-300" />}
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                      {isAnalyzing ? 'Analyzing Fabric...' : 'Capture Photo'}
                    </span>
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-4">Item Name</label>
                <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full h-14 bg-white rounded-2xl px-6 border border-gray-100 font-bold" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-4">Description</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full h-24 bg-white rounded-2xl p-6 border border-gray-100 text-sm font-medium resize-none" placeholder="Details about fit, material, or history..." />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-4">Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Category})} className="w-full h-14 bg-white rounded-2xl px-6 border border-gray-100 font-bold appearance-none">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-4">Condition</label>
                  <select value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value as Condition})} className="w-full h-14 bg-white rounded-2xl px-6 border border-gray-100 font-bold appearance-none">
                    {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-xl ${formData.isPublic ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {formData.isPublic ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest">{formData.isPublic ? 'Public Swap' : 'Private Only'}</p>
                    <p className="text-[9px] text-gray-400 font-medium">Visible to community</p>
                  </div>
                </div>
                <button 
                  onClick={() => setFormData({...formData, isPublic: !formData.isPublic})}
                  className={`w-14 h-8 rounded-full transition-colors relative ${formData.isPublic ? 'bg-black' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${formData.isPublic ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              <Button onClick={handleSave} className="w-full h-16" disabled={!formData.imageUrl || !formData.name}>
                Add to Closet
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
