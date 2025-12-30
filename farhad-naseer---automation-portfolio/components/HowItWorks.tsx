
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery & Analysis",
      description: "We dive deep into your current processes to identify manual bottlenecks and opportunities for high-impact automation."
    },
    {
      number: "02",
      title: "Workflow Architecture",
      description: "I design a custom technical blueprint showing how your tools will communicate and where the data will flow."
    },
    {
      number: "03",
      title: "Build & Integration",
      description: "Using modern tools and custom code, I build the automation, connect the APIs, and set up the logic."
    },
    {
      number: "04",
      title: "Testing & Deployment",
      description: "Rigorous testing ensures 100% reliability. Once live, I provide documentation and ongoing support."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-dark-900/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-extrabold mb-6">The Path to Automation</h2>
          <p className="text-slate-600 dark:text-slate-400">A structured approach to transforming your manual work into digital assets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-10"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left group">
              <div className="w-20 h-20 rounded-full bg-white dark:bg-dark-900 border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center mb-8 group-hover:border-neon transition-colors duration-500 bg-clip-padding">
                <span className="text-3xl font-display font-extrabold text-neon">{step.number}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
