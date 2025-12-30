
import React from 'react';
import { CheckCircle2, ShieldCheck, Zap, MessageSquare, Target } from 'lucide-react';

const WhyChoose: React.FC = () => {
  const reasons = [
    {
      icon: <Target className="text-neon" size={24} />,
      title: "Business-Focused",
      text: "I don't just build code; I build solutions that impact your bottom line and save actual payroll hours."
    },
    {
      icon: <CheckCircle2 className="text-neon" size={24} />,
      title: "Custom Tailored",
      text: "No 'one-size-fits-all'. Every workflow is built specifically for your business logic and toolset."
    },
    {
      icon: <ShieldCheck className="text-neon" size={24} />,
      title: "Secure & Scalable",
      text: "Robust architectures designed to handle growth without breaking, keeping your data private and secure."
    },
    {
      icon: <MessageSquare className="text-neon" size={24} />,
      title: "Clear Communication",
      text: "Transparent updates, detailed documentation, and prompt responses. You're never in the dark."
    }
  ];

  return (
    <section className="py-24 overflow-hidden relative">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <span className="text-neon font-bold uppercase tracking-widest text-xs">Why Work With Me</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mt-4 mb-8">
            Experience the <span className="neon-text italic">Power</span> of Professional Automation
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {reasons.map((reason, idx) => (
              <div key={idx} className="flex flex-col space-y-3">
                <div className="flex items-center space-x-3">
                  {reason.icon}
                  <h4 className="font-bold text-lg">{reason.title}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl">
            <img src="https://picsum.photos/seed/automation/800/600" alt="Farhad Naseer Working" className="w-full h-auto" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent flex items-end p-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-neon flex items-center justify-center">
                  <Zap className="text-dark-950" />
                </div>
                <div>
                  <p className="text-white font-bold">Farhad Naseer</p>
                  <p className="text-neon text-xs font-medium">Lead Automation Architect</p>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative background shape */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-neon/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
