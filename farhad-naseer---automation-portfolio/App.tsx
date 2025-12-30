
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Tools from './components/Tools';
import WhyChoose from './components/WhyChoose';
import CaseStudies from './components/CaseStudies';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Assistant from './components/Assistant';
import { Theme, Page } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(Theme.DARK);
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const toggleTheme = () => {
    setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  };

  const navigate = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen font-sans bg-white dark:bg-dark-950 text-slate-900 dark:text-white transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} currentPage={currentPage} navigate={navigate} />
      
      <main className="pt-20">
        {currentPage === Page.HOME && (
          <>
            <Hero navigate={navigate} />
            <Problem />
            <HowItWorks />
            <Tools />
            <WhyChoose />
            <CaseStudies />
          </>
        )}

        {currentPage === Page.SERVICES && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-50 dark:bg-dark-900/30 py-16 border-b border-slate-200 dark:border-slate-800">
              <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-4">Our Services</h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                  Comprehensive automation solutions designed to scale your operations and eliminate manual inefficiencies.
                </p>
              </div>
            </div>
            <Services />
            <div className="container mx-auto px-6 pb-24 text-center">
               <button 
                onClick={() => navigate(Page.CONTACT)}
                className="bg-neon text-dark-950 px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl"
               >
                 Start Your Project Now
               </button>
            </div>
          </div>
        )}

        {currentPage === Page.CONTACT && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[70vh] flex items-center">
            <ContactForm />
          </div>
        )}
      </main>

      <Footer theme={theme} toggleTheme={toggleTheme} navigate={navigate} />
      <Assistant />
    </div>
  );
};

export default App;
