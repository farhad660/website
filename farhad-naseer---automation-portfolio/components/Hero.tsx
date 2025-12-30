
import React from 'react';
import { ArrowRight, Zap, Clock, TrendingUp } from 'lucide-react';
import { Page } from '../types';

interface HeroProps {
  navigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ navigate }) => {
  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-neon/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-neon/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center space-x-2 bg-slate-100 dark:bg-slate-800/50 px-4 py-2 rounded-full mb-8 border border-slate-200 dark:border-slate-700">
          <Zap size={16} className="text-neon" />
          <span className="text-xs font-semibold tracking-wide uppercase text-slate-600 dark:text-slate-300">Workflow Specialist & Automation Expert</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-display font-extrabold mb-6 leading-tight max-w-5xl mx-auto">
          Automate Your Business Workflows. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-green-400">Save Time. Scale Faster.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
          Custom automation solutions that eliminate manual work, connect your tools, and boost efficiency so you can focus on growth.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
          <button 
            onClick={() => navigate(Page.CONTACT)}
            className="w-full sm:w-auto px-8 py-4 bg-neon text-dark-950 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center shadow-xl"
          >
            Book a Free Consultation
            <ArrowRight size={20} className="ml-2" />
          </button>
          <button 
            onClick={() => navigate(Page.SERVICES)}
            className="w-full sm:w-auto px-8 py-4 border border-slate-300 dark:border-slate-700 rounded-full font-bold text-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            View Services
          </button>
        </div>

        {/* Stats / Proof */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-slate-200 dark:border-slate-800 pt-12">
          <div className="flex flex-col items-center">
            <div className="bg-neon/10 p-3 rounded-xl mb-4">
              <Clock className="text-neon" size={24} />
            </div>
            <span className="text-2xl font-bold">100+ Hours</span>
            <span className="text-sm text-slate-500">Saved per Month / Client</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-neon/10 p-3 rounded-xl mb-4">
              <TrendingUp className="text-neon" size={24} />
            </div>
            <span className="text-2xl font-bold">40% Efficiency</span>
            <span className="text-sm text-slate-500">Average Operational Boost</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-neon/10 p-3 rounded-xl mb-4">
              <Zap className="text-neon" size={24} />
            </div>
            <span className="text-2xl font-bold">0% Error Rate</span>
            <span className="text-sm text-slate-500">In Automated Processes</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
