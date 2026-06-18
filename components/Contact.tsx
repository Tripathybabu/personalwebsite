'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, GitFork, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: 'mrtmanas74@gmail.com',
    href: 'mailto:mrtmanas74@gmail.com',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/20',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7327062131',
    href: 'tel:+917327062131',
    color: 'text-violet-400',
    bg: 'bg-violet-500/20',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bhubaneswar, India',
    href: null,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/20',
  },
  {
    icon: Globe,
    label: 'LinkedIn',
    value: 'manas-ranjan-tripathy',
    href: 'https://linkedin.com/in/manas-ranjan-tripathy-94b823233',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/20',
  },
  {
    icon: GitFork,
    label: 'GitHub',
    value: 'Tripathybabu',
    href: 'https://github.com/Tripathybabu',
    color: 'text-slate-300',
    bg: 'bg-slate-500/20',
  },
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a0f]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Reach Out</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-slate-400 max-w-xl mx-auto">
            I&apos;m currently open to new opportunities. Whether you have a project, a question, or just
            want to say hi — my inbox is always open!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-white mb-6">Contact Details</h3>
            {contactItems.map(({ icon: Icon, label, value, href, color, bg }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#12121f] border border-indigo-500/20 card-glow group"
              >
                <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} className={color} />
                </div>
                <div className="min-w-0">
                  <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-slate-200 text-sm font-medium hover:text-indigo-400 transition-colors truncate block"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-200 text-sm font-medium">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Quick message form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-glow rounded-2xl bg-[#12121f] border border-green-500/30 p-10 flex flex-col items-center justify-center gap-4 text-center min-h-[320px]"
              >
                <CheckCircle size={48} className="text-green-400" />
                <h4 className="text-white text-xl font-bold">Message Sent!</h4>
                <p className="text-slate-400 text-sm max-w-xs">
                  Thanks for reaching out. I&apos;ll get back to you soon!
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-indigo-400 text-sm hover:text-indigo-300 transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="card-glow rounded-2xl bg-[#12121f] border border-indigo-500/20 p-6 space-y-4"
              >
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                    <AlertCircle size={16} />
                    Something went wrong. Please try again.
                  </div>
                )}
                <div>
                  <label className="text-slate-400 text-sm mb-1.5 block">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full bg-[#0a0a0f] border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-sm mb-1.5 block">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full bg-[#0a0a0f] border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-slate-600"
                  />
                </div>
                <div>
                  <label className="text-slate-400 text-sm mb-1.5 block">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Hi Manas, I'd love to work with you on..."
                    required
                    className="w-full bg-[#0a0a0f] border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors resize-none placeholder:text-slate-600"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
