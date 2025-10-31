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
    <div className="frame-container">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="min-h-screen pb-20">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;