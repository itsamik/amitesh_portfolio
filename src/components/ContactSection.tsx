import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, CheckCircle2, Mail, Phone, RotateCcw, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

const TOPICS = [
  'Founder’s Office role',
  'Business & Strategy',
  'Startup / Building',
  'Growth & Operations',
  'Coffee chat / Advice',
  'Other',
];

interface ContactSectionProps {
  onReplayIntro: () => void;
}

export function ContactSection({ onReplayIntro }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<string>('');

  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '/api/contact';

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `[Portfolio] ${topic} — ${name || 'Hello'}`
  )}&body=${encodeURIComponent(
    `Hi Amitesh,\n\n${message}\n\n— ${name}${email ? ` (${email})` : ''}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    if (!name.trim()) {
      setStatus('error');
      setFeedback('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please write at least a short message (10+ characters).');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('NO_BACKEND');
      }

      const data = await res.json();
      if (!res.ok || data.ok === false) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message right now. Please try email directly.');
        return;
      }

      setStatus('success');
      setDeliveryMode(data.mode || 'server-stored');
      setFeedback(
        data.message ||
          'Thank you — your message was received and logged on the server.'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'No active mail backend was reachable on this host. Click "Open in Email App" below to send directly to Amitesh — nothing was lost.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-[#282c23] bg-[#0b0c0a] px-6 pb-10 pt-24 text-[#f4f1ea] md:px-10 md:pt-36 lg:pl-16"
    >
      {/* Subtle dark olive glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 45% at 85% 20%, rgba(183, 214, 107, 0.1), transparent 65%), radial-gradient(45% 40% at 15% 85%, rgba(142, 168, 75, 0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#b7d66b]">
            05
          </span>
          <span className="block h-px w-14 bg-[#b7d66b]/70 md:w-20" />
          <span className="mono-label text-[0.68rem] text-[#a8a69d]">CONTACT</span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          {/* Left Column: Statement + Direct Contact Channels */}
          <div className="flex flex-col justify-between">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7 }}
                className="display-xl text-[#f4f1ea]"
              >
                Let&apos;s <span className="text-[#b7d66b]">Connect.</span>
              </motion.h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#a8a69d] md:text-base">
                Always up for a good conversation — about opportunities, interesting ideas,
                business problems or something worth building.
              </p>

              <div className="mt-12 space-y-5 border-t border-[#282c23] pt-8">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  data-cursor="interactive"
                  className="group flex items-center gap-4 text-sm transition-colors hover:text-[#b7d66b]"
                >
                  <span className="mono-label w-20 text-[0.58rem] text-[#7b7d73]">EMAIL</span>
                  <span className="flex items-center gap-2 break-all text-[#f4f1ea] group-hover:text-[#b7d66b]">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#b7d66b]" />
                    {CONTACT_INFO.email}
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  className="group flex items-center gap-4 text-sm transition-colors"
                >
                  <span className="mono-label w-20 text-[0.58rem] text-[#7b7d73]">LINKEDIN</span>
                  <span className="flex items-center gap-1.5 text-[#f4f1ea] group-hover:text-[#b7d66b]">
                    {CONTACT_INFO.linkedinLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#b7d66b]" />
                  </span>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  data-cursor="interactive"
                  className="group flex items-center gap-4 text-sm transition-colors"
                >
                  <span className="mono-label w-20 text-[0.58rem] text-[#7b7d73]">PHONE</span>
                  <span className="flex items-center gap-2 text-[#f4f1ea] group-hover:text-[#b7d66b]">
                    <Phone className="h-3.5 w-3.5 text-[#b7d66b]" />
                    {CONTACT_INFO.phone}
                  </span>
                </a>
              </div>
            </div>

            {/* Minimal Closing AK Monogram Visual */}
            <div className="mt-14 hidden items-center gap-5 lg:flex">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#393f32]">
                <span className="font-display text-2xl font-semibold tracking-[0.14em] text-[#b7d66b]">
                  AK
                </span>
              </div>
              <div className="mono-label text-[0.58rem] leading-relaxed text-[#7b7d73]">
                BASED IN INDIA
                <br />
                PGP · MASTERS&apos; UNION
              </div>
            </div>
          </div>

          {/* Right Column: Reference-style Minimal Underline Contact Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mono-label block text-[0.58rem] text-[#7b7d73]"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border-b border-[#393f32] bg-transparent pb-3 text-sm text-[#f4f1ea] placeholder-[#55584e] transition-colors focus:border-[#b7d66b] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mono-label block text-[0.58rem] text-[#7b7d73]"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 w-full border-b border-[#393f32] bg-transparent pb-3 text-sm text-[#f4f1ea] placeholder-[#55584e] transition-colors focus:border-[#b7d66b] focus:outline-none"
                />
              </div>
            </div>

            {/* Topic Chip Selector */}
            <div>
              <span className="mono-label block text-[0.58rem] text-[#7b7d73]">
                What would you like to discuss?
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {TOPICS.map((item) => {
                  const active = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      data-cursor="interactive"
                      className={`mono-label border px-3 py-2 text-[0.58rem] transition-colors ${
                        active
                          ? 'border-[#b7d66b] bg-[#b7d66b] text-[#0c0e09]'
                          : 'border-[#393f32] text-[#a8a69d] hover:border-[#b7d66b]/60 hover:text-[#f4f1ea]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mono-label block text-[0.58rem] text-[#7b7d73]"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about the role, problem, or idea..."
                className="mt-2 w-full resize-none border-b border-[#393f32] bg-transparent pb-3 text-sm text-[#f4f1ea] placeholder-[#55584e] transition-colors focus:border-[#b7d66b] focus:outline-none"
              />
            </div>

            {/* Status Feedback */}
            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-3 border border-[#b7d66b]/60 bg-[#b7d66b]/10 p-4 text-sm text-[#d1ea8f]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b7d66b]" />
                <div>
                  <p className="font-medium">{feedback}</p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#a8a69d]">
                    {deliveryMode === 'email-sent'
                      ? 'Delivered via configured email relay'
                      : 'Stored securely on backend endpoint (/api/contact)'}
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="space-y-3 border border-[#c98b5c]/60 bg-[#c98b5c]/10 p-4 text-sm text-[#e9c8a6]"
              >
                <p>{feedback}</p>
                <a
                  href={mailtoHref}
                  className="mono-label inline-flex items-center gap-2 border border-[#e9c8a6]/60 px-3 py-2 text-[0.58rem] text-[#f4f1ea] hover:border-[#b7d66b] hover:text-[#b7d66b]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open in Email App
                </a>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                data-cursor="interactive"
                className="mono-label flex items-center gap-2.5 border border-[#b7d66b] bg-[#b7d66b] px-7 py-3.5 text-[0.65rem] font-medium text-[#0c0e09] transition-all hover:bg-[#d1ea8f] disabled:opacity-60"
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Send message'}</span>
                <Send className="h-3.5 w-3.5" />
              </button>

              <a
                href={mailtoHref}
                data-cursor="interactive"
                className="mono-label text-[0.58rem] text-[#7b7d73] underline decoration-[#393f32] underline-offset-4 transition-colors hover:text-[#b7d66b]"
              >
                Or email directly ↗
              </a>
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-[#282c23] pt-8 text-center md:flex-row md:text-left">
          <div>
            <div className="font-display text-lg font-semibold tracking-[0.1em] text-[#f4f1ea]">
              AMITESH KUMAR
            </div>
            <div className="mono-label mt-1 text-[0.56rem] text-[#7b7d73]">
              © 2026 Amitesh Kumar. All rights reserved.
            </div>
          </div>

          <div className="mono-label text-[0.6rem] tracking-[0.26em] text-[#a8a69d]">
            BUILD / SOLVE / LEARN / REPEAT
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              data-cursor="interactive"
              className="mono-label flex items-center gap-1.5 text-[0.58rem] text-[#7b7d73] transition-colors hover:text-[#b7d66b]"
            >
              <RotateCcw className="h-3 w-3" />
              Replay intro
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-cursor="interactive"
              aria-label="Back to top"
              className="mono-label flex items-center gap-1.5 border border-[#393f32] px-3.5 py-2 text-[0.58rem] text-[#f4f1ea] transition-colors hover:border-[#b7d66b] hover:text-[#b7d66b]"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
