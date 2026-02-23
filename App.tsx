import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FaceFitLab from './pages/FaceFitLab';
import HealthDashboard from './pages/HealthDashboard';
import ShopSmart from './pages/ShopSmart';
import EyewearCare from './pages/EyewearCare';
import Profile from './pages/Profile';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home setPage={setCurrentPage} />;
      case Page.FaceFitLab:
        return <FaceFitLab />;
      case Page.HealthDashboard:
        return <HealthDashboard />;
      case Page.ShopSmart:
        return <ShopSmart />;
      case Page.EyewearCare:
        return <EyewearCare />;
      case Page.Profile:
        return <Profile />;
      default:
        return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans text-gray-800">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
