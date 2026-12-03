import React, { useState } from 'react';
import { Mail, Send, CheckCircle, AlertCircle, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const ContactSection: React.FC = () => {
  const { email, phone, location, github, linkedin } = PORTFOLIO_DATA.personalInfo;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 800);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-white/10 light:border-slate-200 bg-[#0b0f17]/40 light:bg-slate-50/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-3xl mb-12 space-y-2.5">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400 light:text-blue-600 font-semibold">
            08 — Contact
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-hero-name font-extrabold text-white light:text-zinc-950 leading-tight">
            Let&apos;s Work Together
          </h2>
          <p className="text-base text-slate-400 light:text-zinc-600">
            Open to SOC Analyst (L1), Junior Security Analyst, and cybersecurity engineering opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="ed-card rounded-2xl p-6 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 light:text-zinc-600 mb-3">
                Direct Channels
              </h3>

              <a
                href={`mailto:${email}`}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#05070b] light:bg-white border border-white/10 light:border-slate-200 hover:border-blue-500/45 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-blue-400 light:text-blue-600 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400 light:text-zinc-500">Email</div>
                    <div className="text-sm font-medium text-white light:text-zinc-900 truncate">{email}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
              </a>

              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#05070b] light:bg-white border border-white/10 light:border-slate-200 hover:border-blue-500/45 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-blue-400 light:text-blue-600 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 light:text-zinc-500">Phone</div>
                    <div className="text-sm font-medium text-white light:text-zinc-900">{phone}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#05070b] light:bg-white border border-white/10 light:border-slate-200">
                <MapPin className="w-4 h-4 text-white light:text-blue-600 shrink-0" />
                <div>
                  <div className="text-[11px] font-mono text-slate-400 light:text-zinc-500">Location</div>
                  <div className="text-sm font-medium text-white light:text-zinc-900">{location}</div>
                </div>
              </div>

              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#05070b] light:bg-white border border-white/10 light:border-slate-200 hover:border-blue-500/45 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-4 h-4 text-blue-400 light:text-blue-600 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 light:text-zinc-500">LinkedIn</div>
                    <div className="text-sm font-medium text-white light:text-zinc-900">Connect on LinkedIn</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
              </a>

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#05070b] light:bg-white border border-white/10 light:border-slate-200 hover:border-blue-500/45 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-4 h-4 text-white light:text-zinc-800 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 light:text-zinc-500">GitHub</div>
                    <div className="text-sm font-medium text-white light:text-zinc-900">View Repositories</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="ed-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="border-b border-white/10 light:border-slate-200 pb-4">
                <h3 className="text-lg font-display font-bold text-white light:text-zinc-900">
                  Send a Message
                </h3>
                <p className="text-xs text-slate-400 light:text-zinc-600 mt-0.5">
                  Typically responds within 24–48 hours.
                </p>
              </div>

              {status === 'success' && (
                <div className="p-3.5 rounded-xl bg-blue-500/15 border border-blue-500/40 text-blue-300 light:text-blue-700 text-xs font-mono flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Message sent successfully. Thank you for reaching out.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/30 text-white light:text-zinc-900 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-blue-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 light:text-zinc-700 mb-1.5">
                    Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070b] light:bg-white border border-white/15 light:border-slate-300 text-sm text-white light:text-zinc-900 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 light:text-zinc-700 mb-1.5">
                    Email <span className="text-blue-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070b] light:bg-white border border-white/15 light:border-slate-300 text-sm text-white light:text-zinc-900 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 light:text-zinc-700 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="SOC Analyst role / Security collaboration"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070b] light:bg-white border border-white/15 light:border-slate-300 text-sm text-white light:text-zinc-900 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 light:text-zinc-700 mb-1.5">
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070b] light:bg-white border border-white/15 light:border-slate-300 text-sm text-white light:text-zinc-900 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-y"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
