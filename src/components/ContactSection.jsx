import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Loader2, Mail, Send } from 'lucide-react';

export default function ContactSection({ profile, accent, copyText, showToast }) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [formSending, setFormSending] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formFallback, setFormFallback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formSending) return;

    const name = contactForm.name.trim();
    const email = contactForm.email.trim();
    const subject = contactForm.subject.trim() || `Portfolio Inquiry from ${name}`;
    const message = contactForm.message.trim();

    if (!name || !email || !message) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setFormFallback(null);
    setFormSending(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Could not reach mail service');
      }

      setFormSent(true);
      setContactForm({ name: '', email: '', subject: '', message: '' });
      showToast('Message sent to inbox!');
    } catch {
      const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      setFormError('Direct delivery was blocked by the network. Send via your email app or copy below:');
      setFormFallback({
        mailtoHref,
        plainText: `To: ${profile.email}\nSubject: ${subject}\nFrom: ${name} (${email})\n\n${message}`,
      });
    } finally {
      setFormSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-b border-white/10 relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full blur-[130px] opacity-20 pointer-events-none"
        style={{ background: accent.hex }}
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">
              05 // CONTACT
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight leading-none">
              LET&apos;S GET <span style={{ color: accent.hex }}>IN TOUCH</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Have a project, role, or collaboration in mind? Drop a message or copy my email directly.
          </p>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => copyText(profile.email)}
              className="w-full p-4 rounded-xl bg-[var(--card-bg)] border border-white/10 hover:border-white/30 flex items-center justify-between transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" style={{ color: accent.hex }} />
                <div>
                  <div className="text-[10px] font-mono uppercase text-zinc-500">Email</div>
                  <div className="text-sm font-medium text-white">{profile.email}</div>
                </div>
              </div>
              <Copy className="w-4 h-4 text-zinc-500" />
            </button>

            <div className="p-4 rounded-xl bg-[var(--card-bg)] border border-white/10 flex items-center gap-3">
              <Globe className="w-4 h-4" style={{ color: accent.hex }} />
              <div>
                <div className="text-[10px] font-mono uppercase text-zinc-500">Location</div>
                <div className="text-sm font-medium text-white">{profile.location}</div>
              </div>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="w-full p-4 rounded-xl bg-[var(--card-bg)] border border-white/10 hover:border-white/30 flex items-center justify-between transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <Github className="w-4 h-4" style={{ color: accent.hex }} />
                <div>
                  <div className="text-[10px] font-mono uppercase text-zinc-500">GitHub</div>
                  <div className="text-sm font-medium text-white">@anusjawed68-cpu</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[var(--card-bg)] border border-white/10 p-6 sm:p-8">
            {formSent ? (
              <div className="py-10 text-center space-y-4">
                <div
                  className="w-12 h-12 rounded-full mx-auto flex items-center justify-center text-black"
                  style={{ backgroundColor: accent.hex }}
                >
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Your inquiry has been delivered to{' '}
                  <span className="text-white font-medium">{profile.email}</span>. I&apos;ll get back
                  to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSent(false)}
                  className="px-5 py-2 rounded-full text-xs font-mono uppercase border border-white/20 hover:border-white/50"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--page-bg)] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[var(--page-bg)] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Project inquiry / Collaboration"
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--page-bg)] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell me about what you are building..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--page-bg)] border border-white/10 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/40 resize-none"
                  />
                </div>

                {formError && (
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2.5">
                    <p className="text-xs font-mono text-amber-300">{formError}</p>
                    {formFallback && (
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={formFallback.mailtoHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold text-black"
                          style={{ backgroundColor: accent.hex }}
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Open Email App
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText(formFallback.plainText)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono border border-white/20 text-white hover:border-white/50"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          Copy Message
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formSending}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-black transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: accent.hex,
                    boxShadow: `0 8px 30px -6px ${accent.hexGlow}`,
                  }}
                >
                  {formSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
