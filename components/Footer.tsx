'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { GitFork, Briefcase, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

const socials = [
  {
    icon: GitFork,
    href: 'https://github.com/Tripathybabu',
    label: 'GitHub',
    desc: 'View my code',
    gradient: 'from-slate-700 to-slate-600',
    hoverClass: 'hover:border-slate-500/50 hover:shadow-slate-500/20',
  },
  {
    icon: Briefcase,
    href: 'https://linkedin.com/in/manas-ranjan-tripathy-94b823233',
    label: 'LinkedIn',
    desc: "Let's connect",
    gradient: 'from-blue-700 to-blue-500',
    hoverClass: 'hover:border-blue-500/50 hover:shadow-blue-500/20',
  },
  {
    icon: Mail,
    href: 'mailto:mrtmanas74@gmail.com',
    label: 'Email',
    desc: 'Say hello',
    gradient: 'from-indigo-600 to-violet-600',
    hoverClass: 'hover:border-indigo-500/50 hover:shadow-indigo-500/20',
  },
] as const;

type SocialItem = typeof socials[number];

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function MagneticCard({ icon: Icon, href, label, desc, gradient, hoverClass }: SocialItem) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18 });
  const sy = useSpring(my, { stiffness: 220, damping: 18 });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      aria-label={label}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left - r.width / 2) * 0.3);
        my.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { mx.set(0); my.set(0); setHovered(false); }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className={`group relative flex flex-col items-center gap-3 rounded-2xl bg-[#12121f] border border-slate-700/40 p-6 w-36 shadow-lg hover:shadow-xl ${hoverClass} transition-all duration-300 cursor-pointer`}
    >
      <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>
        <Icon size={22} className="text-white" />
      </div>
      <span className="text-white text-sm font-semibold">{label}</span>
      <span className="text-slate-600 text-[11px] text-center">{desc}</span>
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 4, y: hovered ? 0 : -4 }}
        transition={{ duration: 0.2 }}
        className="absolute top-3 right-3 text-slate-500"
      >
        <ArrowUpRight size={12} />
      </motion.div>
    </motion.a>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#07070f] overflow-hidden">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:52px_52px]" />
        <motion.div
          animate={{ x: [0, 70, 0], y: [0, -40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-indigo-600/5 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -55, 0], y: [0, 45, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-3xl"
        />
      </div>

      {/* CTA section */}
      <div className="relative border-b border-white/[0.04] py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-5 py-2 mb-10"
          >
            <motion.span
              animate={{ scale: [1, 1.6, 1], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="block w-2 h-2 rounded-full bg-emerald-400"
            />
            <span className="text-emerald-400 text-sm font-medium">Open to new opportunities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6"
          >
            Let's build something{' '}
            <span className="gradient-text">amazing</span>{' '}
            <br className="hidden md:block" />
            together.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg mb-14 max-w-lg mx-auto"
          >
            2+ years shipping production-grade web applications. Let's turn your idea into reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {socials.map((s) => (
              <MagneticCard key={s.label} {...s} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="relative px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <a href="#" className="text-4xl font-black gradient-text block mb-3">MRT</a>
              <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
                MERN Stack Developer specializing in React, Node.js, and modern cloud integrations.
              </p>
              <div className="flex items-center gap-1.5 mt-4 text-slate-700 text-xs">
                <MapPin size={12} />
                <span>Bhubaneswar, Odisha, India</span>
              </div>
            </div>

            <div>
              <p className="text-slate-500 font-semibold text-xs mb-5 uppercase tracking-widest">Navigate</p>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                {navLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-slate-600 hover:text-indigo-400 text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      <span className="h-px w-0 group-hover:w-3 bg-indigo-400 transition-all duration-300 inline-block" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-slate-500 font-semibold text-xs mb-5 uppercase tracking-widest">Contact</p>
              <div className="space-y-2.5">
                <a
                  href="mailto:mrtmanas74@gmail.com"
                  className="text-slate-600 hover:text-indigo-400 text-sm transition-colors block"
                >
                  mrtmanas74@gmail.com
                </a>
                <p className="text-slate-600 text-sm">+91 7327062131</p>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/15 to-transparent mb-6" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-slate-700 text-xs">
            <p>© {new Date().getFullYear()} Manas Ranjan Tripathy. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Crafted with{' '}
              <motion.span
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-rose-500 text-sm"
              >
                ♥
              </motion.span>{' '}
              in Bhubaneswar
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
