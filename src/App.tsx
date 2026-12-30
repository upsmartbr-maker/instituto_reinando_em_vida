import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { Home } from './pages/Home';
import { SocialActions } from './pages/SocialActions';
import { Volunteers } from './pages/Volunteers';
import { Donations } from './pages/Donations';
import { Library } from './pages/Library';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/Admin/AdminDashboard';

export const AppContent: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('home');

  const renderCurrentView = () => {
    switch (currentTab) {
      case 'home':
        return <Home setCurrentTab={setCurrentTab} />;
      case 'actions':
        return <SocialActions setCurrentTab={setCurrentTab} />;
      case 'volunteers':
        return <Volunteers setCurrentTab={setCurrentTab} />;
      case 'donations':
        return <Donations />;
      case 'library':
        return <Library />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Home setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-800 font-sans selection:bg-brand-500 selection:text-white">
      <div>
        <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />
        <main className="w-full">
          {renderCurrentView()}
        </main>
      </div>
      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
