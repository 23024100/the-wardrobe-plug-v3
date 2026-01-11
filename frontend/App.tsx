
import React, { useState, useEffect } from 'react';
import { Navbar, Header } from './components/Navbar';
import { Explore } from './pages/Explore';
import { Wardrobe } from './pages/Wardrobe';
import { Swap } from './pages/Swap';
import { Inbox } from './pages/Inbox';
import { Profile } from './pages/Profile';
import { AddItem } from './pages/AddItem';
import { Auth } from './pages/Auth';
import { Chats as Stylist } from './pages/Chats';
import { ItemDetailModal } from './components/ItemDetailModal';
import { ClothingItem, User } from './types';
import { api } from './services/apiService';
import './index.css';

const App: React.FC = () => {
  const getInitialUser = () => {
    const saved = sessionStorage.getItem('wp_user');
    return saved ? JSON.parse(saved) : null;
  };

  const [user, setUser] = useState<User | null>(getInitialUser());
  const [activeTab, setActiveTab] = useState('explore');
  const [showAddItem, setShowAddItem] = useState(false);
  const [wardrobe, setWardrobe] = useState<ClothingItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('wp_user', JSON.stringify(user));
      refreshWardrobe();
    } else {
      sessionStorage.removeItem('wp_user');
    }
  }, [user]);

  const refreshWardrobe = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const data = await api.getWardrobe(user.id || (user as any)._id);
      setWardrobe(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async (item: ClothingItem) => {
    await api.addItem(item);
    refreshWardrobe();
  };

  const handleRemove = async (id: string) => {
    await api.removeItem(id);
    refreshWardrobe();
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('explore');
  };

  const handleItemClick = (item: ClothingItem) => {
    setSelectedItem(item);
  };

  if (!user) return <Auth onLogin={setUser} />;

  const renderContent = () => {
    if (showAddItem) return <AddItem user={user} onBack={() => setShowAddItem(false)} onAdded={handleAdd} />;
    
    switch (activeTab) {
      case 'explore': return <Explore onAskStylist={() => setActiveTab('stylist')} onItemClick={handleItemClick} />;
      case 'wardrobe': return <Wardrobe items={wardrobe} onAddClick={() => setShowAddItem(true)} onRemove={handleRemove} onItemClick={handleItemClick} />;
      case 'swap': return <Swap wardrobe={wardrobe} user={user} onDetailClick={handleItemClick} />;
      case 'stylist': return <Stylist wardrobe={wardrobe} />;
      case 'inbox': return <Inbox user={user} />;
      case 'profile': return <Profile user={user} itemCount={wardrobe.length} onLogout={handleLogout} />;
      default: return <Explore onAskStylist={() => setActiveTab('stylist')} onItemClick={handleItemClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pb-32 pt-20">
      <Header user={user} onInboxClick={() => setActiveTab('inbox')} />
      <main className="px-6 py-8 mx-auto max-w-[1600px] animate-in fade-in duration-500">
        {renderContent()}
      </main>
      {!showAddItem && <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />}
      
      {selectedItem && (
        <ItemDetailModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
          onAction={() => { setActiveTab('swap'); setSelectedItem(null); }}
          actionLabel="Find a Swap Partner"
        />
      )}
    </div>
  );
};

export default App;
