
import React from 'react';

const Tools: React.FC = () => {
  const categories = [
    { name: "Automation", items: ["Zapier", "Make.com", "n8n", "Custom Webhooks"] },
    { name: "CRMs", items: ["HubSpot", "Pipedrive", "Salesforce", "GoHighLevel"] },
    { name: "Data", items: ["Google Sheets", "Airtable", "PostgreSQL", "BigQuery"] },
    { name: "AI", items: ["OpenAI API", "Anthropic", "Gemini", "Claude"] },
    { name: "Apps", items: ["Slack", "Discord", "Shopify", "Stripe"] }
  ];

  return (
    <section className="py-20 border-y border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/3">
            <h2 className="text-3xl font-display font-extrabold mb-4">Tech Stack & Ecosystem</h2>
            <p className="text-slate-600 dark:text-slate-400">
              I work with industry-leading platforms and custom APIs to build reliable, high-performing automations.
            </p>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 dark:bg-dark-900/50">
                <h4 className="font-bold text-neon mb-4 text-xs uppercase tracking-widest">{cat.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-white dark:bg-dark-800 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
