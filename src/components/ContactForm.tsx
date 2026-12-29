'use client';

import { useState } from 'react';
import { MessageSquare, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('submitting');
    setErrorMsg('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        confetti({
          particleCount: 80,
          spread: 72,
          origin: { y: 0.6 },
          colors: ['#06b6d4', '#10b981', '#22d3ee', '#ffffff'],
          disableForReducedMotion: true,
        });
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Failed to connect to the mail service. Please try again.');
    }
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl">
      {status === 'success' && (
        <div
          role="status"
          className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-center"
        >
          <span className="text-xs font-mono font-bold text-emerald-300 flex items-center justify-center gap-1.5">
            <CheckCircle2 size={16} /> MESSAGE SENT
          </span>
          <p className="text-xs text-slate-200 mt-1">
            Thank you for reaching out. Shouvik will respond to your email shortly.
          </p>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-2xl bg-rose-500/15 border border-rose-400/35 text-center"
        >
          <span className="text-xs font-mono font-bold text-rose-300 flex items-center justify-center gap-1.5">
            <AlertCircle size={16} /> SUBMISSION FAILED
          </span>
          <p className="text-xs text-slate-200 mt-1">{errorMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-xs font-semibold font-mono text-slate-300 uppercase tracking-wider">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Miller"
              className="lg-input px-4 py-3 text-sm"
              required
              disabled={status === 'submitting'}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-xs font-semibold font-mono text-slate-300 uppercase tracking-wider">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="lg-input px-4 py-3 text-sm"
              required
              disabled={status === 'submitting'}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-xs font-semibold font-mono text-slate-300 uppercase tracking-wider">
            Project Details or Message
          </label>
          <textarea
            id="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your web app, backend API, automation tool, or UI/UX redesign..."
            className="lg-input px-4 py-3 text-sm resize-none"
            required
            disabled={status === 'submitting'}
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          data-loading={status === 'submitting' ? 'true' : undefined}
          className="lg-btn-primary w-full !py-3.5"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Sending Message...
            </>
          ) : (
            <>
              <MessageSquare size={16} /> Send Direct Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
