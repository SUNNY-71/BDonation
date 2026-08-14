import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, User, HelpCircle, Heart, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SanjivaniChatbot = () => {
  const { lang } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Namaste! I am Sanjivani AI 🤖. How can I assist you with Blood Donation eligibility, Organ Pledging, or finding nearby Emergency Blood Banks in India?'
    }
  ]);

  const quickPrompts = [
    "Am I eligible to donate blood?",
    "Which blood group is universal donor?",
    "How to pledge organs in India?",
    "Emergency O- blood in Patna"
  ];

  const handleSend = (userQuery) => {
    const q = (userQuery || input).trim();
    if (!q) return;

    const userMsg = { sender: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Generate intelligent AI response based on query
    setTimeout(() => {
      let reply = "";
      const lower = q.toLowerCase();

      if (lower.includes('eligible') || lower.includes('age') || lower.includes('weight')) {
        reply = "🩸 **Blood Donation Eligibility Criteria in India:**\n\n- Age: 18 to 65 years\n- Weight: Minimum 45 kg\n- Hemoglobin: Minimum 12.5 g/dL\n- Gap: 3 months (90 days) for males, 4 months for females\n- Sound health: No active infection, recent tattoos (wait 6 months), or major surgery.";
      } else if (lower.includes('universal') || lower.includes('group') || lower.includes('compatibility')) {
        reply = "🧬 **Blood Group Compatibility:**\n\n- **O- Negative**: Universal Donor (Can donate to all groups A+, A-, B+, B-, O+, O-, AB+, AB-).\n- **AB+ Positive**: Universal Recipient (Can receive blood from all groups).\n- **O+ Positive**: Can donate to O+, A+, B+, AB+.";
      } else if (lower.includes('organ') || lower.includes('pledge') || lower.includes('myth')) {
        reply = "🫀 **Organ Donation in India (NOTTO Guidelines):**\n\n- Any citizen aged 18+ can pledge organs.\n- Organs pledged after brain death: Heart, Kidneys, Liver, Lungs, Corneas, Pancreas.\n- **Myth Buster**: Organ retrieval is performed with utmost surgical dignity and does NOT disfigure the body for last rites.";
      } else if (lower.includes('patna') || lower.includes('hospital') || lower.includes('bank')) {
        reply = "🏥 **Verified Blood Banks in Patna:**\n\n1. **Red Cross Blood Bank**, Gandhi Maidan (Ph: +91 612 2201928)\n2. **AIIMS Patna Transfusion Center**, Phulwari Sharif\n3. **Paras HMRI Blood Bank**, Bailey Road\n\nUse our 'Find Blood' tab or trigger Emergency SOS for immediate donor alerts!";
      } else {
        reply = "Thank you for reaching out! LifeFlow connects donors, patients, and hospitals in real time. You can use the top **EMERGENCY SOS** button for immediate blood requests or search our **Live Donor Map**.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 border-2 border-white/20 transition-transform active:scale-95 group"
        >
          <div className="relative">
            <Bot className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
          </div>
          <span className="font-extrabold text-xs tracking-wide hidden group-hover:inline pr-1">
            Ask Sanjivani AI
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl w-80 sm:w-96 overflow-hidden flex flex-col h-[480px] animate-fade-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-rose-600 to-red-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm flex items-center gap-1">
                  <span>Sanjivani AI Assistant</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </h4>
                <p className="text-[10px] text-rose-100">Live Health & Donation Guidance</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/20"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 dark:bg-slate-950/50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0 mt-1 text-[10px] font-bold">
                    AI
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-rose-600 text-white rounded-br-none font-medium'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm rounded-bl-none whitespace-pre-line'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex gap-1.5 overflow-x-auto">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(qp)}
                className="whitespace-nowrap bg-white dark:bg-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask about blood eligibility, organ pledge..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <button
              type="submit"
              className="bg-rose-600 hover:bg-rose-700 text-white p-2 rounded-xl"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
