'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, RotateCcw, Copy, Check, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  'CodeWA v1.0.1',
  'Tech Stack',
  'Top Projects',
  'How to Hire',
  'YouTube Channels',
];

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  sender: 'ai',
  text: "Hi! I'm **Shouvik's AI Assistant**. Ask me about **CodeWA v1.0.1**, his projects, tech stack, YouTube channels, or how to hire him.",
  timestamp: '',
};

function formatSafeMarkdown(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  return escaped
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
    .replace(/• (.*?)(\n|$)/g, '<span class="block pl-3 relative before:content-[\'•\'] before:absolute before:left-0 before:text-cyan-300">$1</span>')
    .replace(
      /\[(.*?)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|\/[^\s)]*)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer" class="text-cyan-300 underline underline-offset-2 hover:text-emerald-300 transition-colors">$1</a>',
    )
    .replace(/\n/g, '<br />');
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    const onOutside = (e: PointerEvent) => {
      if (isOpen && panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('open-ai-chat', onOpen);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      window.removeEventListener('open-ai-chat', onOpen);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    }
  }, [messages, isOpen]);

  const sendMessage = async (preset?: string) => {
    const text = (preset ?? input).trim();
    if (!text || loading) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text, timestamp: now }]);
    if (!preset) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json().catch(() => ({}));
      const reply =
        data?.reply ||
        'Could not reach the assistant right now. Email Shouvik directly at **shouvikdaswork@gmail.com**.';
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'ai',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'ai',
          text: 'Network error. Please email **shouvikdaswork@gmail.com** directly!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const copyReply = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="print:hidden">
      {/* Clean Floating Trigger Pill */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Assistant"
            className="fixed z-50 inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-bold text-xs shadow-[0_10px_30px_rgba(6,182,212,0.4)] hover:shadow-[0_14px_38px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer touch-manipulation"
            style={{
              bottom: 'max(1rem, env(safe-area-inset-bottom))',
              right: 'max(1rem, env(safe-area-inset-right))',
            }}
          >
            <Sparkles size={14} />
            <span>Ask AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Clean Responsive Liquid Glass Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="AI Portfolio Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[390px] max-h-[78dvh] z-50 flex flex-col rounded-3xl overflow-hidden bg-[#07111f]/92 backdrop-blur-2xl border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 text-[#04111c] flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white leading-tight truncate">Ask Shouvik AI</p>
                  <p className="text-[10px] font-mono text-emerald-300 leading-tight">Online · Portfolio Knowledge</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setMessages([WELCOME_MSG])}
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="w-8 h-8 rounded-full bg-white/6 hover:bg-white/14 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close AI Assistant"
                  className="w-8 h-8 rounded-full bg-white/6 hover:bg-white/14 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 overscroll-contain">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`relative group max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] font-medium rounded-br-sm'
                        : 'bg-white/8 border border-white/10 text-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {m.sender === 'ai' ? (
                      <div dangerouslySetInnerHTML={{ __html: formatSafeMarkdown(m.text) }} />
                    ) : (
                      <span>{m.text}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1 px-1">
                    {m.timestamp && <span className="text-[10px] text-slate-400 font-mono">{m.timestamp}</span>}
                    {m.sender === 'ai' && m.id !== 'welcome' && (
                      <button
                        type="button"
                        onClick={() => copyReply(m.id, m.text)}
                        className="inline-flex items-center gap-1 text-[10px] text-slate-400 hover:text-cyan-300 cursor-pointer"
                      >
                        {copiedId === m.id ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copiedId === m.id ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white/8 border border-white/10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3.5 pb-2 flex items-center gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-white/6 hover:bg-white/14 border border-white/10 text-[11px] font-medium text-slate-200 transition-all cursor-pointer touch-manipulation disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 p-3 border-t border-white/10"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Shouvik…"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-full bg-white/8 border border-white/12 focus:border-cyan-400/60 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#04111c] flex items-center justify-center shrink-0 hover:opacity-95 active:scale-95 transition-all cursor-pointer disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
