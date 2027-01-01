'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Bot, MessageSquare, X, Send, Sparkles } from 'lucide-react';

export default function AIChatAssistant() {
  const { t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your City Clinic AI Health Assistant. How can I help you today with symptoms, doctor appointments, or medicine info?' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'I recommend consulting one of our specialists at City Clinic.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I am here to assist with health inquiries. Please call our emergency helpline for urgent care.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-[#6558F5] to-[#18B7A0] text-white p-4 rounded-full shadow-2xl hover:scale-105 transition flex items-center gap-2.5 font-bold text-sm"
        >
          <Sparkles className="w-5 h-5 text-[#FFB547] animate-bounce" />
          <span>{t.aiAssistant}</span>
        </button>
      ) : (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-80 sm:w-96 flex flex-col h-[500px] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#6558F5] to-[#18B7A0] p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#FFB547]" />
              </div>
              <div>
                <h4 className="font-bold text-sm">City Clinic AI</h4>
                <p className="text-[10px] text-indigo-100">Always here to help</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-[#6558F5] text-white rounded-br-none' 
                    : 'bg-white text-slate-800 shadow-sm border border-slate-100 rounded-bl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-xs text-slate-500 animate-pulse">
                  Analyzing health inquiry...
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t.askAiPlaceholder}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#6558F5]"
            />
            <button 
              type="submit"
              className="bg-[#6558F5] hover:bg-indigo-700 text-white p-2.5 rounded-xl transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
