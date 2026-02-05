import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../GNBPlogo.png';

interface NavbarProps {
  toggleTheme: () => void;
  isDark: boolean;
  onDonateClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleTheme, isDark, onDonateClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-stone-50/80 dark:bg-earth-950/80 backdrop-blur-xl border-stone-200 dark:border-earth-800 py-3' 
            : 'bg-transparent border-transparent py-6 lg:py-8'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex justify-between items-center">
          
          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-earth-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-earth-800 rounded-full transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <a href="#home" className="relative block">
             <img 
               src={logo} 
               alt="Global Network for Better Planet" 
               className="h-16 w-auto object-contain"
             />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.slice(0, 5).map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-sm font-semibold text-earth-900/70 dark:text-stone-300 tracking-wider hover:text-earth-900 dark:hover:text-white transition-colors uppercase relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-earth-600 dark:bg-earth-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-6">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-earth-900 dark:text-stone-100 hover:bg-stone-200 dark:hover:bg-earth-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Donate Button */}
            <button 
              onClick={onDonateClick}
              className="hidden sm:block bg-earth-900 dark:bg-stone-100 text-stone-100 dark:text-earth-950 px-8 py-3 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-earth-900/10 dark:shadow-none"
            >
              Donate Now
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 right-0 bg-stone-50 dark:bg-earth-950 z-40 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6 h-full">
              {NAV_LINKS.map((link, i) => (
                <motion.a 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.label} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-earth-900 dark:text-stone-100 font-serif text-3xl font-medium border-b border-stone-200 dark:border-earth-800 pb-4"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => { setIsOpen(false); onDonateClick(); }}
                className="mt-4 w-full bg-earth-900 dark:bg-stone-100 text-white dark:text-earth-950 py-4 rounded-xl font-bold text-lg"
              >
                Donate Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;