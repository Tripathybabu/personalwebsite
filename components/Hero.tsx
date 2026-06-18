'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GitFork, Globe, Mail, Phone, ChevronDown, ArrowRight, Terminal } from 'lucide-react';

const roles = ['MERN Stack Developer', 'Full-Stack Engineer', 'React Specialist', 'Node.js Expert'];

const techStack = [
  'React.js', 'Next.js', 'Node.js', 'NestJS', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Prisma ORM',
  'GraphQL', 'Redux', 'Angular', 'Vite', 'Tailwind CSS', 'Material UI', 'Git',
  'REST APIs', 'JWT + RBAC', 'Azure Blob', 'AWS S3', 'Stripe', 'Samsung Tizen', 'Claude AI', 'Codex',
];

const codeLines = [
  { tokens: [{ t: 'const ', c: 'text-violet-400 font-semibold' }, { t: 'developer', c: 'text-yellow-300' }, { t: ' = {', c: 'text-white' }] },
  { tokens: [{ t: '  name', c: 'text-cyan-300' }, { t: ': ', c: 'text-white' }, { t: '"Manas Ranjan Tripathy"', c: 'text-green-400' }, { t: ',', c: 'text-white' }] },
  { tokens: [{ t: '  role', c: 'text-cyan-300' }, { t: ': ', c: 'text-white' }, { t: '"Senior Software Developer"', c: 'text-green-400' }, { t: ',', c: 'text-white' }] },
  { tokens: [{ t: '  experience', c: 'text-cyan-300' }, { t: ': ', c: 'text-white' }, { t: '"3+ Years"', c: 'text-orange-400' }, { t: ',', c: 'text-white' }] },
  { tokens: [{ t: '  stack', c: 'text-cyan-300' }, { t: ': [', c: 'text-white' }] },
  { tokens: [{ t: '    ', c: '' }, { t: '"React"', c: 'text-green-400' }, { t: ', ', c: 'text-white' }, { t: '"NestJS"', c: 'text-green-400' }, { t: ', ', c: 'text-white' }, { t: '"Next.js"', c: 'text-green-400' }] },
  { tokens: [{ t: '    ', c: '' }, { t: '"PostgreSQL"', c: 'text-green-400' }, { t: ', ', c: 'text-white' }, { t: '"Tizen TV"', c: 'text-green-400' }, { t: ', ', c: 'text-white' }, { t: '"Claude AI"', c: 'text-orange-400' }] },
  { tokens: [{ t: '  ],', c: 'text-white' }] },
  { tokens: [{ t: '  location', c: 'text-cyan-300' }, { t: ': ', c: 'text-white' }, { t: '"Bhubaneswar, India 🇮🇳"', c: 'text-green-400' }, { t: ',', c: 'text-white' }] },
  { tokens: [{ t: '  status', c: 'text-cyan-300' }, { t: ': ', c: 'text-white' }, { t: '"Available ✓"', c: 'text-emerald-400 font-semibold' }] },
  { tokens: [{ t: '};', c: 'text-white' }] },
];

function Typewriter() {
  const [text, setText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentRole = roles[roleIdx];
    const speed = deleting ? 45 : 100;

    timerRef.current = setTimeout(() => {
      if (!deleting) {
        setText(currentRole.slice(0, text.length + 1));
        if (text.length + 1 === currentRole.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setText(currentRole.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setRoleIdx((p) => (p + 1) % roles.length);
        }
      }
    }, speed);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [text, deleting, roleIdx]);

  return (
    <span className="gradient-text">
      {text}
      <span className="animate-blink ml-0.5 text-indigo-400">|</span>
    </span>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 0.3], [0, -40]);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0a0a0f]">
      {/* Parallax background orbs */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-700/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-violet-700/20 rounded-full blur-[100px]" />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-700/10 rounded-full blur-[80px]" />
      </motion.div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.5) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-10 w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* ── LEFT ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open to new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-3"
          >
            Hi, I&apos;m <br />
            <span className="gradient-text">Manas Ranjan</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-slate-300 mb-6 min-h-[2.5rem]"
          >
            <Typewriter />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl"
          >
            3+ years building scalable full-stack web applications — from blazing-fast React UIs to robust Node.js APIs. Turning complex problems into elegant digital solutions.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 font-semibold transition-all duration-300 hover:border-indigo-400"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex items-center gap-4"
          >
            {[
              { icon: GitFork, href: 'https://github.com/Tripathybabu', label: 'GitHub' },
              { icon: Globe, href: 'https://linkedin.com/in/manas-ranjan-tripathy-94b823233', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:mrtmanas74@gmail.com', label: 'Email' },
              { icon: Phone, href: 'tel:+917327062131', label: 'Phone' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="w-11 h-11 rounded-xl border border-slate-700 hover:border-indigo-500 bg-slate-800/60 hover:bg-indigo-500/20 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/20"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — Code Card ── */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="hidden lg:block"
        >
          <div className="relative">
            {/* Glow behind card */}
            <div className="absolute -inset-4 bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-cyan-600/10 rounded-3xl blur-2xl" />

            {/* Card */}
            <div className="relative rounded-2xl border border-indigo-500/30 bg-[#0e0e1a]/90 backdrop-blur overflow-hidden shadow-2xl shadow-indigo-900/40">
              {/* Editor top bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#13131f] border-b border-slate-800">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="ml-3 flex items-center gap-1.5 text-slate-500 text-xs">
                  <Terminal size={12} />
                  developer.ts
                </div>
              </div>

              {/* Code body */}
              <div className="p-6 font-mono text-sm leading-7">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 + i * 0.08 }}
                    className="flex"
                  >
                    <span className="w-6 text-slate-600 select-none mr-4 text-right flex-shrink-0">{i + 1}</span>
                    <span>
                      {line.tokens.map((tok, j) => (
                        <span key={j} className={tok.c}>{tok.t}</span>
                      ))}
                    </span>
                  </motion.div>
                ))}
                {/* Animated cursor line */}
                <motion.div
                  className="flex mt-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                >
                  <span className="w-6 text-slate-600 select-none mr-4 text-right flex-shrink-0">{codeLines.length + 1}</span>
                  <span className="w-2 h-5 bg-indigo-400 animate-blink rounded-sm" />
                </motion.div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -right-5 px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/30"
            >
              3+ Years Exp
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/30"
            >
              7 Live Projects
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ── Marquee Strip ── */}
      <div className="relative z-10 w-full border-t border-b border-indigo-500/15 bg-indigo-500/5 py-3 overflow-hidden mt-4">
        <div className="flex gap-0 w-max animate-marquee">
          {[...techStack, ...techStack].map((tech, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-6 text-slate-500 text-sm whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-600 hover:text-indigo-400 transition-colors z-10"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={26} />
        </motion.div>
      </motion.a>
    </section>
  );
}
