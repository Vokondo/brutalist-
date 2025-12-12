import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Manifesto } from './components/Manifesto';
import { Protocol } from './components/Protocol';
import { SectorOps } from './components/SectorOps';
import { Stats } from './components/Stats';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { HomeMission } from './components/HomeMission';
import { HomeServices } from './components/HomeServices';
import { HomeClients } from './components/HomeClients';
import { StartEngine } from './components/StartEngine';
import { Pricing } from './components/Pricing';
import { ContactPage } from './components/ContactPage';
import { ScrollProgress } from './components/ScrollProgress';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'manifesto':
        return <Manifesto navigateTo={setCurrentPage} />;
      case 'protocol':
        return <Protocol />;
      case 'sector':
        return <SectorOps />;
      case 'pricing':
        return <Pricing />;
      case 'start-engine':
        return <StartEngine />;
      case 'contact-page':
        return <ContactPage />;
      default:
        return (
          <>
            <Hero navigateTo={setCurrentPage} />
            <Marquee text="META ADS • GOOGLE • TIKTOK • SHOPIFY • KLAVIYO • SEMRUSH • GA4 • LOOKER •" />
            <HomeMission />
            <Stats />
            <HomeServices />
            <HomeClients />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen selection:bg-[#FF6600] selection:text-white overflow-x-hidden">
      {currentPage !== 'home' && <ScrollProgress />}
      <Navbar 
        isMenuOpen={isMenuOpen} 
        toggleMenu={() => setIsMenuOpen(!isMenuOpen)} 
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
      <main>
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;