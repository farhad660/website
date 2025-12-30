
import React from 'react';
import { Cpu, Instagram, Facebook, Briefcase, Sun, Moon } from 'lucide-react';
import { Theme, Page } from '../types';

interface FooterProps {
  theme: Theme;
  toggleTheme: () => void;
  navigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ theme, toggleTheme, navigate }) => {
  return (
    <footer className="py-12 bg-white dark:bg-dark-950 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-8">
          <div className="flex items-center space-x-2">
            <button onClick={() => navigate(Page.HOME)} className="w-8 h-8 bg-neon rounded-md flex items-center justify-center outline-none">
              <Cpu size={18} className="text-dark-950" />
            </button>
            <span className="text-lg font-display font-extrabold tracking-tight">
              FARHAD<span className="text-neon">NASEER</span>
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <a href="https://www.instagram.com/chat_botdeveloper/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neon transition-colors"><Instagram size={20}/></a>
            <a href="https://www.facebook.com/profile.php?id=61584088415813" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neon transition-colors"><Facebook size={20}/></a>
            <a href="https://www.fiverr.com/farhadnaseer/buying?source=avatar_menu_profile" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neon transition-colors"><Briefcase size={20}/></a>
          </div>

          <button 
            onClick={toggleTheme}
            className="flex items-center space-x-2 px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-full text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === Theme.LIGHT ? (
              <>
                <Moon size={14} />
                <span>Switch to Dark Mode</span>
              </>
            ) : (
              <>
                <Sun size={14} className="text-neon" />
                <span>Switch to Light Mode</span>
              </>
            )}
          </button>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Farhad Naseer. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <button onClick={() => navigate(Page.HOME)} className="hover:text-neon">Home</button>
            <button onClick={() => navigate(Page.SERVICES)} className="hover:text-neon">Services</button>
            <button onClick={() => navigate(Page.CONTACT)} className="hover:text-neon">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
