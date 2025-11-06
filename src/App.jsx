import React, { useState } from 'react';
import { Header } from './components/Header';
import { Browse } from './components/Browse';
import { Quiz } from './components/Quiz';
import { MyVaults } from './components/MyVaults';
import { VaultDetail } from './components/VaultDetail';

function App() {
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedVault, setSelectedVault] = useState(null);
  const [userProfile, setUserProfile] = useState({
    riskProfile: null,
    preferredChains: [],
    quizCompleted: false,
    savedVaults: [],
  });

  const handleVaultSelect = (vault) => {
    setSelectedVault(vault);
    setActiveTab('detail');
  };

  const handleQuizComplete = (profile) => {
    setUserProfile(prev => ({
      ...prev,
      ...profile,
      quizCompleted: true
    }));
    setActiveTab('browse');
  };

  const handleSaveVault = (vault) => {
    setUserProfile(prev => ({
      ...prev,
      savedVaults: [...prev.savedVaults.filter(v => v.id !== vault.id), vault]
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'quiz':
        return <Quiz onComplete={handleQuizComplete} />;
      case 'my-vaults':
        return <MyVaults vaults={userProfile.savedVaults} onVaultSelect={handleVaultSelect} />;
      case 'detail':
        return <VaultDetail vault={selectedVault} onBack={() => setActiveTab('browse')} onSave={handleSaveVault} />;
      default:
        return <Browse 
          userProfile={userProfile} 
          onVaultSelect={handleVaultSelect} 
          onSaveVault={handleSaveVault}
        />;
    }
  };

  return (
    <div className="frame-container relative">
      {/* Decorative corner accents */}
      <div className="fixed top-0 left-0 w-32 h-32 pointer-events-none opacity-30 z-0">
        <div className="absolute top-0 left-0 w-full h-full border-t-2 border-l-2 border-primary/50 rounded-tl-3xl"></div>
      </div>
      <div className="fixed top-0 right-0 w-32 h-32 pointer-events-none opacity-30 z-0">
        <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-accent/50 rounded-tr-3xl"></div>
      </div>
      <div className="fixed bottom-0 left-0 w-32 h-32 pointer-events-none opacity-30 z-0">
        <div className="absolute bottom-0 left-0 w-full h-full border-b-2 border-l-2 border-neon-purple/50 rounded-bl-3xl"></div>
      </div>
      <div className="fixed bottom-0 right-0 w-32 h-32 pointer-events-none opacity-30 z-0">
        <div className="absolute bottom-0 right-0 w-full h-full border-b-2 border-r-2 border-primary/50 rounded-br-3xl"></div>
      </div>

      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="min-h-screen pb-20 relative z-10">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
