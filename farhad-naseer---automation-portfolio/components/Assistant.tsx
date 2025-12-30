
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { getAutomationAdvice } from '../services/geminiService';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    {role: 'ai', text: "Hi! I'm Farhad's AI assistant. How can I help you automate your business today?"}
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setIsTyping(true);

    const aiResponse = await getAutomationAdvice(userMsg);
    
    setIsTyping(false);
    setMessages(prev => [...prev, {role: 'ai', text: aiResponse || "I missed that. Could you try again?"}]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-dark-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-neon p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-dark-950">
              <Bot size={24} />
              <div>
                <h4 className="font-bold text-sm leading-none">Automation AI</h4>
                <p className="text-[10px] font-medium opacity-70">Online & ready to help</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-dark-950 hover:bg-dark-950/10 p-1 rounded-lg">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                  msg.role === 'user' 
                  ? 'bg-neon text-dark-950 font-medium rounded-tr-none' 
                  : 'bg-slate-100 dark:bg-slate-800 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-none p-4 text-sm flex space-x-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-slate-100 dark:border-slate-800">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your workflow..."
                className="w-full bg-slate-50 dark:bg-dark-800 rounded-xl pl-4 pr-12 py-3 text-sm border border-slate-200 dark:border-slate-700 focus:border-neon outline-none"
              />
              <button type="submit" className="absolute right-2 top-1.5 p-1.5 bg-neon text-dark-950 rounded-lg shadow-sm hover:scale-110 active:scale-90 transition-all">
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-neon text-dark-950 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all active:scale-95 group relative"
        >
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-dark-950 animate-pulse"></div>
          <MessageSquare size={28} />
        </button>
      )}
    </div>
  );
};

export default Assistant;
