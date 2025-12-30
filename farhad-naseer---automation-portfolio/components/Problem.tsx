
import React from 'react';
import { AlertCircle, Link2Off, MousePointer2, BarChart3 } from 'lucide-react';

const Problem: React.FC = () => {
  const painPoints = [
    {
      icon: <MousePointer2 className="text-red-400" />,
      title: "Manual, Repetitive Tasks",
      description: "Spending hours on copy-pasting data, sending routine emails, and updating status sheets."
    },
    {
      icon: <Link2Off className="text-red-400" />,
      title: "Disconnected Tools",
      description: "Your CRM doesn't talk to your accounting software, and your team is stuck in between."
    },
    {
      icon: <AlertCircle className="text-red-400" />,
      title: "Slow Operations & Errors",
      description: "Manual work leads to human errors, missed leads, and frustrating bottlenecks."
    },
    {
      icon: <BarChart3 className="text-red-400" />,
      title: "No Automation Strategy",
      description: "Knowing automation is needed but not having the expertise to build it effectively."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-dark-900/50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-6">
            Is Your Business Stagnating Due to <span className="text-red-400">Manual Work?</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Most businesses waste 20-30% of their time on tasks that could be fully automated.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {painPoints.map((point, index) => (
            <div key={index} className="bg-white dark:bg-dark-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-red-400/30 transition-all group">
              <div className="mb-4 group-hover:scale-110 transition-transform">{point.icon}</div>
              <h3 className="text-xl font-bold mb-3">{point.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
