
import React, { useState } from 'react';
import { Send, CheckCircle, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      
      const mailtoUrl = `mailto:farhadnaseer296@gmail.com?subject=Automation Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)} (Reply to: ${encodeURIComponent(formData.email)})`;
      
      try {
        window.location.href = mailtoUrl;
      } catch (err) {
        console.warn("Mailto redirection blocked or failed:", err);
        // Fallback or just log
      }
      
      // Reset form after success message
      setTimeout(() => setIsSent(false), 5000);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-dark-900/40">
      <div className="container mx-auto px-6">
        <div className="bg-white dark:bg-dark-900 rounded-[3rem] p-8 md:p-16 border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon/10 rounded-full blur-[100px] -z-0"></div>

          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Ready to <span className="text-neon">Scale?</span></h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                Book your free automation audit today. Let's discuss your workflows and find the best way to eliminate manual work from your business.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-neon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Me Directly</p>
                    <a href="mailto:farhadnaseer296@gmail.com" className="font-bold text-lg hover:text-neon transition-colors">farhadnaseer296@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-neon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Service Area</p>
                    <p className="font-bold text-lg">Remote / Worldwide</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="text-sm font-bold text-slate-500 mb-4 uppercase">Follow the Journey</p>
                <div className="flex space-x-4">
                  <a href="https://www.instagram.com/chat_botdeveloper/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-neon hover:text-dark-950 transition-all"><Instagram size={20}/></a>
                  <a href="https://www.facebook.com/profile.php?id=61584088415813" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-neon hover:text-dark-950 transition-all"><Facebook size={20}/></a>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase mb-2 text-slate-500">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-3 focus:border-neon focus:ring-1 focus:ring-neon transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase mb-2 text-slate-500">Work Email</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-3 focus:border-neon focus:ring-1 focus:ring-neon transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase mb-2 text-slate-500">Project Details</label>
                  <textarea 
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your business workflows..."
                    className="w-full bg-slate-50 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-3 focus:border-neon focus:ring-1 focus:ring-neon transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <button 
                  disabled={isSubmitting || isSent}
                  type="submit" 
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-xl shadow-neon/10 ${isSent ? 'bg-green-500 text-white' : 'bg-neon text-dark-950 hover:scale-[1.02] active:scale-95'}`}
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-dark-950/30 border-t-dark-950 rounded-full animate-spin"></div>
                  ) : isSent ? (
                    <>
                      <CheckCircle size={20} />
                      <span>Message Sent Successfully</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
                <p className="text-[10px] text-center text-slate-500 italic">I typically respond to all serious business inquiries within 12 hours.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;