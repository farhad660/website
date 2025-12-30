
import React from 'react';
import { ExternalLink, Tag } from 'lucide-react';
import { UseCase } from '../types';

const CaseStudyCard: React.FC<{ useCase: UseCase }> = ({ useCase }) => (
  <div className="bg-slate-50 dark:bg-dark-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-all group">
    <div className="flex flex-wrap gap-2 mb-6">
      {useCase.tags.map((tag, idx) => (
        <span key={idx} className="text-[10px] font-bold uppercase tracking-wider bg-neon/10 text-neon px-2.5 py-1 rounded-full flex items-center">
          <Tag size={10} className="mr-1" />
          {tag}
        </span>
      ))}
    </div>
    <h3 className="text-2xl font-bold mb-4 group-hover:text-neon transition-colors">{useCase.title}</h3>
    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">{useCase.description}</p>
    <button className="text-sm font-bold flex items-center hover:translate-x-1 transition-transform">
      Learn More
      <ExternalLink size={14} className="ml-2" />
    </button>
  </div>
);

const CaseStudies: React.FC = () => {
  const cases: UseCase[] = [
    {
      title: "Real-time Lead Management",
      description: "Automated a sales funnel that capture leads from Meta Ads, qualifies them via AI, and schedules a call on Calendly automatically.",
      tags: ["CRM", "AI", "Facebook Ads"]
    },
    {
      title: "Automated Reporting Hub",
      description: "Built a central dashboard that aggregates sales data from Stripe, Shopify, and Amazon into a custom Google Sheets portal with daily Slack summaries.",
      tags: ["Data Sync", "E-commerce", "Dashboards"]
    },
    {
      title: "AI Support Agent",
      description: "Implemented a custom GPT-4 powered assistant that handles 70% of routine customer inquiries before escalating to human support.",
      tags: ["Customer Support", "OpenAI", "Zapier"]
    }
  ];

  return (
    <section id="case-studies" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-display font-extrabold mb-4">Real Results from Real Automations</h2>
            <p className="text-slate-600 dark:text-slate-400">See how custom workflows have transformed operations for various businesses.</p>
          </div>
          <a href="https://www.fiverr.com/farhadnaseer" target="_blank" rel="noopener noreferrer" className="text-neon font-bold flex items-center border-b border-neon pb-1">
            Browse all Fiverr Reviews
            <ExternalLink size={16} className="ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((useCase, idx) => (
            <CaseStudyCard key={idx} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
