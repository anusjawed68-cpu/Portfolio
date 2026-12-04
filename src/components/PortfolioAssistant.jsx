import React, { useState } from 'react';
import { Send, X } from 'lucide-react';

export default function PortfolioAssistant({ profile, accent }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'bot',
      text: `Hey! Ask me anything about ${profile.name}, his stack, projects, or availability.`,
    },
  ]);

  const answerAssistant = (question) => {
    const q = question.toLowerCase();
    if (q.includes('stack') || q.includes('skill') || q.includes('tech')) {
      return 'Core stack is React.js, Tailwind CSS, JavaScript/TypeScript, Node.js, Express, and MongoDB/PostgreSQL — with a focus on crisp UI and smooth CSS/React motion.';
    }
    if (q.includes('project') || q.includes('work')) {
      return 'Featured work includes PulseDesk (operations hub), Kinetix UI (motion component kit), BazaarFlow (e-commerce storefront), and LedgerTrack. Click any project card to inspect details.';
    }
    if (q.includes('hire') || q.includes('avail') || q.includes('contact') || q.includes('email')) {
      return `Open to freelance projects, internships, and full-time frontend roles! Reach out directly at ${profile.email} or use the Contact form below.`;
    }
    return `Thanks for asking! You can explore the Projects track, switch the accent palette in the top bar, or reach out via ${profile.email}.`;
  };

  const handleChatSend = (textToSend) => {
    const trimmed = (textToSend ?? chatInput).trim();
    if (!trimmed) return;
    const reply = answerAssistant(trimmed);
    setChatMessages((prev) => [...prev, { role: 'user', text: trimmed }, { role: 'bot', text: reply }]);
    setChatInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-5 sm:right-5 z-50 flex flex-col items-end pointer-events-none">
      {chatOpen && (
        <div className="pointer-events-auto mb-3 w-full sm:w-[360px] max-w-[calc(100vw-2rem)] max-h-[min(76vh,480px)] flex flex-col rounded-2xl bg-[var(--card-bg)] border border-white/15 shadow-2xl overflow-hidden animate-modal-pop">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-black/30 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-6 h-6 rounded-full object-cover object-top border border-white/20 shrink-0 bg-white/10"
              />
              <span className="text-xs font-mono font-bold uppercase tracking-wider truncate">
                Anus&apos;s Guide
              </span>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            data-native-scroll="true"
            className="flex-1 min-h-[160px] overflow-y-auto p-3.5 sm:p-4 space-y-2.5 text-xs sm:text-[13px]"
          >
            {chatMessages.map((m, i) => (
              <div
                key={i}
                className={`p-2.5 sm:p-3 rounded-xl max-w-[88%] break-words leading-relaxed ${
                  m.role === 'user' ? 'ml-auto text-black font-medium' : 'bg-white/[0.06] text-zinc-200'
                }`}
                style={m.role === 'user' ? { backgroundColor: accent.hex } : undefined}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="px-3.5 pb-2.5 pt-1 flex flex-wrap gap-1.5 shrink-0">
            {['Tech stack?', 'Best projects?', 'Availability?'].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleChatSend(q)}
                className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-white/15 text-zinc-300 hover:border-white/40 hover:text-white transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleChatSend();
            }}
            className="p-3 border-t border-white/10 flex items-center gap-2 shrink-0 bg-white/10/20"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about stack or work..."
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[var(--page-bg)] border border-white/15 text-sm sm:text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/40"
            />
            <button
              type="submit"
              className="p-2.5 rounded-lg text-black shrink-0 transition-transform active:scale-95"
              style={{ backgroundColor: accent.hex }}
              aria-label="Send chat message"
            >
              <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setChatOpen((v) => !v)}
        className="pointer-events-auto flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full text-xs font-mono font-bold uppercase text-black shadow-2xl transition-transform hover:scale-105"
        style={{
          backgroundColor: accent.hex,
          boxShadow: `0 10px 30px -5px ${accent.hexGlow}`,
        }}
      >
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-6 h-6 rounded-full object-cover object-top border border-black/30 bg-black/15 shrink-0"
        />
        <span>{chatOpen ? 'Close' : 'Ask Anus'}</span>
      </button>
    </div>
  );
}
