'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, GitFork, Play, CreditCard, BarChart3, ArrowUpRight, Globe, Briefcase, Home, Tv } from 'lucide-react';

const projects = [
  {
    title: 'Clippi',
    subtitle: 'Screen Recording Platform',
    description: 'Full-stack screen recording platform with Next.js. Features PiP camera, chunked CDN upload, JWT auth, and PostgreSQL metadata — built for scale.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Bunny CDN', 'JWT'],
    link: 'https://clippiui.icodexa.com/',
    icon: Play,
    gradient: 'from-indigo-600 to-violet-600',
    glowColor: 'rgba(99,102,241,0.3)',
    period: 'Jul 2025 – Present',
    highlights: ['Chunked CDN upload', 'PiP camera', 'JWT auth', 'Responsive UI'],
    badge: 'Live',
  },
  {
    title: 'Floyee',
    subtitle: 'Payment Tracking System',
    description: 'Angular-powered payment tracking app with responsive dashboards, invoice management, and real-time API integration for seamless financial operations.',
    tech: ['Angular 14', 'TypeScript', 'REST APIs', 'Responsive UI'],
    link: 'https://www.floyee.com',
    icon: CreditCard,
    gradient: 'from-violet-600 to-cyan-600',
    glowColor: 'rgba(139,92,246,0.3)',
    period: 'Jan 2025 – Present',
    highlights: ['Dashboards', 'Invoice mgmt', 'Real-time data', 'Angular'],
    badge: 'Live',
  },
  {
    title: 'My Finalyst',
    subtitle: 'Financial Audit Platform',
    description: 'Comprehensive financial year audit platform — analyzes statements, identifies discrepancies, and delivers actionable compliance recommendations.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
    link: 'https://app.myfinalyst.com',
    icon: BarChart3,
    gradient: 'from-cyan-600 to-indigo-600',
    glowColor: 'rgba(6,182,212,0.3)',
    period: 'Nov 2023 – Present',
    highlights: ['Financial analysis', 'Compliance', 'Discrepancy AI', 'Reports'],
    badge: 'Live',
  },
  {
    title: 'Orocast',
    subtitle: 'Samsung TV OTT Platform',
    description: 'Samsung Tizen TV app for Rixosys\'s in-house OTT platform — Netflix-style experience with movies, series, live TV, EPG, podcasts, and genre browsing. Built with AI-assisted development using Claude AI and OpenAI Codex for accelerated delivery.',
    tech: ['Samsung Tizen', 'JavaScript', 'Claude AI', 'Codex', 'REST APIs'],
    link: 'https://github.com/Tripathybabu',
    icon: Tv,
    gradient: 'from-purple-600 to-pink-600',
    glowColor: 'rgba(147,51,234,0.3)',
    period: '2025 – Present',
    highlights: ['Live TV + EPG', 'Movies & Series', 'Podcast & Genres', 'AI-assisted dev'],
    badge: 'Live',
  },
  {
    title: 'SteadyHOA',
    subtitle: 'HOA Management Platform',
    description: 'Frontend for a self-managed HOA software platform — clean dashboards for dues collection, maintenance request tracking, document storage, and compliance logging built for volunteer board members managing 10–150 unit communities.',
    tech: ['React.js', 'TypeScript', 'TailwindCSS', 'REST APIs'],
    link: 'https://steadyhoa.com/',
    icon: Home,
    gradient: 'from-green-600 to-lime-600',
    glowColor: 'rgba(22,163,74,0.3)',
    period: '2025 – Present',
    highlights: ['Dues dashboard', 'Maintenance requests', 'Document storage', 'Compliance logs'],
    badge: 'Live',
  },
  {
    title: 'SkillTap',
    subtitle: 'Job Portal Backend',
    description: 'Scalable Node.js/Express backend for a job portal — job search, application tracking, and profile management with Stripe subscription billing, Google/GitHub OAuth, FCM push notifications, and optimised PostgreSQL indexing for instant results.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Stripe', 'AWS S3', 'OAuth'],
    link: 'https://github.com/Tripathybabu',
    icon: Briefcase,
    gradient: 'from-rose-600 to-orange-600',
    glowColor: 'rgba(244,63,94,0.3)',
    period: 'Sep 2025 – Present',
    highlights: ['Stripe billing', 'Google/GitHub OAuth', 'FCM notifications', 'SQL indexing'],
    badge: 'Live',
  },
  {
    title: 'Impact33',
    subtitle: 'ESG & Agenda 33 Compliance Platform',
    description: 'Full-stack multi-tenant SaaS for Global Alliance Group UAE — NestJS + PostgreSQL + Prisma backend with JWT/RBAC, Azure Blob file storage, PDF/Excel report generation, and a React/Vite frontend with English/Arabic i18n.',
    tech: ['NestJS', 'PostgreSQL', 'Prisma', 'React', 'TypeScript', 'Azure', 'JWT'],
    link: 'https://staging.impact33.ae/',
    icon: Globe,
    gradient: 'from-emerald-600 to-teal-600',
    glowColor: 'rgba(16,185,129,0.3)',
    period: 'Jun 2026 – Present',
    highlights: ['Multi-tenant RBAC', 'PDF/Excel reports', 'Azure Blob storage', 'En/AR i18n'],
    badge: 'Staging',
  },
];

function TiltCard({ children, glowColor }: { children: React.ReactNode; glowColor: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="relative h-full"
    >
      {/* Dynamic glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 pointer-events-none"
        whileHover={{ opacity: 1 }}
        style={{ background: `radial-gradient(circle at 50% 50%, ${glowColor}, transparent 70%)`, filter: 'blur(20px)' }}
      />
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: 1200 }}>
          {projects.map(({ title, subtitle, description, tech, link, icon: Icon, gradient, glowColor, period, highlights, badge }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex flex-col"
            >
              <TiltCard glowColor={glowColor}>
                <div className="relative h-full rounded-2xl bg-[#12121f] border border-slate-800 hover:border-slate-600 transition-colors duration-300 overflow-hidden flex flex-col card-glow">
                  {/* Top gradient bar */}
                  <div className={`h-1.5 bg-gradient-to-r ${gradient} w-full flex-shrink-0`} />

                  {/* Card header with icon */}
                  <div className={`relative bg-gradient-to-br ${gradient} opacity-10 absolute inset-0 pointer-events-none`} />

                  <div className="p-6 flex flex-col flex-1 relative">
                    <div className="flex items-start justify-between mb-5">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} p-0.5 flex-shrink-0`}>
                        <div className="w-full h-full rounded-[10px] bg-[#12121f] flex items-center justify-center">
                          <Icon size={20} className="text-white" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${badge === 'Staging' ? 'bg-amber-500/15 border-amber-500/30 text-amber-400' : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'}`}>
                          {badge}
                        </span>
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-indigo-400 transition-colors"
                          aria-label={`Visit ${title}`}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-0.5">{title}</h3>
                    <p className={`text-sm font-semibold mb-1 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                      {subtitle}
                    </p>
                    <p className="text-xs text-slate-600 mb-4">{period}</p>

                    <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{description}</p>

                    {/* Highlights */}
                    <div className="grid grid-cols-2 gap-1.5 mb-5">
                      {highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-center gap-1.5 text-xs text-slate-400"
                        >
                          <span className="w-1 h-1 rounded-full bg-indigo-500 flex-shrink-0" />
                          {h}
                        </div>
                      ))}
                    </div>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700/60 text-slate-400 text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group w-full py-2.5 rounded-xl bg-gradient-to-r ${gradient} text-white text-sm font-semibold text-center transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-xl hover:opacity-90`}
                    >
                      <ExternalLink size={14} className="group-hover:rotate-12 transition-transform" />
                      View Live
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Tripathybabu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-slate-700 hover:border-indigo-500 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-indigo-500/10 transition-all duration-300 text-sm font-medium group"
          >
            <GitFork size={17} className="group-hover:rotate-12 transition-transform" />
            View More on GitHub
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
