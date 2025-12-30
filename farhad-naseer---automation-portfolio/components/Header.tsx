
import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Cpu } from 'lucide-react';
import { Theme, Page } from '../types';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  currentPage: Page;
  navigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, currentPage, navigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: Page) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || currentPage !== Page.HOME ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <button 
          onClick={() => handleNavClick(Page.HOME)} 
          className="flex items-center space-x-2 group outline-none"
        >
          <div className="w-10 h-10 bg-neon rounded-lg flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
            <Cpu size={24} className="text-dark-950" />
          </div>
          <span className="text-xl font-display font-extrabold tracking-tight">
            FARHAD<span className="text-neon">NASEER</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => handleNavClick(Page.HOME)} 
            className={`text-sm font-medium hover:text-neon transition-colors ${currentPage === Page.HOME ? 'text-neon' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => handleNavClick(Page.SERVICES)} 
            className={`text-sm font-medium hover:text-neon transition-colors ${currentPage === Page.SERVICES ? 'text-neon' : ''}`}
          >
            Services
          </button>
          <button 
            onClick={() => handleNavClick(Page.CONTACT)} 
            className={`text-sm font-medium hover:text-neon transition-colors ${currentPage === Page.CONTACT ? 'text-neon' : ''}`}
          >
            Contact
          </button>
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === Theme.LIGHT ? <Moon size={20} /> : <Sun size={20} className="text-neon" />}
          </button>
          <button 
            onClick={() => handleNavClick(Page.CONTACT)} 
            className="bg-neon text-dark-950 px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-lg active:scale-95"
          >
            Book Consultation
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={toggleTheme} className="p-2">
            {theme === Theme.LIGHT ? <Moon size={20} /> : <Sun size={20} className="text-neon" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-dark-900 border-b border-slate-200 dark:border-slate-800 py-6 px-6 flex flex-col space-y-4 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <button 
            className={`text-lg font-medium text-left ${currentPage === Page.HOME ? 'text-neon' : ''}`} 
            onClick={() => handleNavClick(Page.HOME)}
          >
            Home
          </button>
          <button 
            className={`text-lg font-medium text-left ${currentPage === Page.SERVICES ? 'text-neon' : ''}`} 
            onClick={() => handleNavClick(Page.SERVICES)}
          >
            Services
          </button>
          <button 
            className={`text-lg font-medium text-left ${currentPage === Page.CONTACT ? 'text-neon' : ''}`} 
            onClick={() => handleNavClick(Page.CONTACT)}
          >
            Contact
          </button>
          <button 
            onClick={() => handleNavClick(Page.CONTACT)} 
            className="bg-neon text-dark-950 text-center py-3 rounded-lg font-bold"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
