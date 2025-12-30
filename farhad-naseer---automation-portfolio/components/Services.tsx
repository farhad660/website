
import React from 'react';
import { Layers, Puzzle, Users, Table, BrainCircuit, Lightbulb, ShieldCheck } from 'lucide-react';
import { ServiceCardProps } from '../types';

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, items, icon }) => (
  <div className="glass p-8 rounded-3xl group hover:border-neon/40 transition-all duration-300 flex flex-col h-full">
    <div className="w-14 h-14 bg-neon/10 rounded-2xl flex items-center justify-center mb-6 text-neon group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">{description}</p>
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start text-sm">
          <div className="mt-1.5 mr-2 w-1.5 h-1.5 rounded-full bg-neon"></div>
          <span className="text-slate-700 dark:text-slate-300">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <Layers size={28} />,
      title: "Business Workflow Automation",
      description: "End-to-end automation across departments to streamline core operations.",
      items: [
        "Departmental process mapping",
        "Multi-step logic creation",
        "Time & bottleneck analysis"
      ]
    },
    {
      icon: <Puzzle size={28} />,
      title: "Tool & App Integrations",
      description: "Seamlessly connect your favorite tools like Slack, Shopify, and Google Workspace.",
      items: [
        "Custom API connections",
        "Webhook configurations",
        "Two-way data synchronization"
      ]
    },
    {
      icon: <Users size={28} />,
      title: "CRM Automation",
      description: "Master your sales cycle with automated lead capture and follow-up flows.",
      items: [
        "HubSpot/Pipedrive/Salesforce setup",
        "Automated sequence triggers",
        "Lead scoring & qualification"
      ]
    },
    {
      icon: <Table size={28} />,
      title: "Sheets & Database Automation",
      description: "Eliminate manual data entry and keep your databases perfectly synced.",
      items: [
        "Advanced Spreadsheet scripting",
        "Airtable & Notion database flows",
        "Automated cleanup & validation"
      ]
    },
    {
      icon: <BrainCircuit size={28} />,
      title: "AI-Powered Automations",
      description: "Leverage LLMs and AI models to make intelligent decisions in your workflows.",
      items: [
        "Automated content generation",
        "AI customer support routing",
        "Data insight extraction"
      ]
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Automation Consulting",
      description: "Strategic guidance on how to scale your infrastructure without adding more staff.",
      items: [
        "Scalability audits",
        "Tech stack recommendations",
        "ROI forecasting"
      ]
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Support & Optimization",
      description: "Long-term maintenance and monitoring to ensure your systems never go down.",
      items: [
        "24/7 Workflow monitoring",
        "Regular logic updates",
        "Bug fixes & troubleshooting"
      ]
    }
  ];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-neon font-bold tracking-widest uppercase text-xs">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mt-4 mb-6">Automation Solutions for Every Need</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From simple data entry tasks to complex AI-integrated business systems, I build robust workflows tailored to your business goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
