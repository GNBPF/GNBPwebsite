import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GetInvolved from './components/GetInvolved';
import Footer from './components/Footer';
import BackgroundArt from './components/BackgroundArt';
import DonateModal from './components/DonateModal';

const App: React.FC = () => {
  // Theme State
  const [isDark, setIsDark] = useState(false);
  
  // Modal State
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  // Initialize Theme on Mount
  useEffect(() => {
    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Toggle Theme Handler
  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isDonateOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isDonateOpen]);

  return (
    <div className={`font-sans antialiased relative transition-colors duration-500 ${isDark ? 'bg-earth-950 text-stone-100' : 'bg-stone-50 text-earth-900'}`}>
      
      {/* Background Layer */}
      <BackgroundArt />
      
      {/* Navigation with props */}
      <Navbar 
        toggleTheme={toggleTheme} 
        isDark={isDark} 
        onDonateClick={() => setIsDonateOpen(true)}
      />
      
      <main>
        <Hero />
        <GetInvolved />
      </main>
      
      <Footer />

      {/* Donate Modal Portal */}
      <DonateModal 
        isOpen={isDonateOpen} 
        onClose={() => setIsDonateOpen(false)} 
      />
    </div>
  );
};

export default App;