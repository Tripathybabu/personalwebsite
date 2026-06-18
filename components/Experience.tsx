'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

const achievements = [
  'Built Orocast — a Samsung Tizen TV OTT platform (Netflix-style) featuring live TV, EPG, movies, series, podcasts, and genre browsing, leveraging Claude AI and OpenAI Codex for accelerated delivery.',
  'Developed Clippi, a production screen recording platform with PiP camera overlay, chunked CDN upload to Bunny CDN, JWT auth, and PostgreSQL metadata — handling real-world scale from day one.',
  'Architected the Impact33 full-stack platform (NestJS + PostgreSQL + Prisma) for Global Alliance Group UAE — multi-tenant ESG/Agenda 33 compliance SaaS with JWT/RBAC, Azure Blob storage, PDF/Excel reports, and English/Arabic i18n.',
  'Delivered the SkillTap job portal backend (Node.js + Express + PostgreSQL) with Stripe subscription billing, Google/GitHub OAuth, FCM push notifications, and optimised SQL indexing for instant search.',
  'Contributed to Floyee, an Angular 14 payment tracking platform with responsive dashboards, invoice management, and real-time REST API integration serving active clients.',
  'Introduced GraphQL alongside REST APIs to reduce over-fetching and improve data communication efficiency across multiple SaaS products.',
  'Championed Git-based workflows, PR reviews, and clean code architecture across all projects, maintaining production stability with zero critical downtime incidents.',
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#0d0d1a]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Career</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-12"
          >
            {/* Timeline dot */}
            <div className="absolute left-4 top-6 w-5 h-5 rounded-full bg-indigo-500 border-4 border-[#0d0d1a] shadow-lg shadow-indigo-500/50 md:left-1/2 md:-translate-x-1/2 md:top-6" />

            {/* Left side — meta info */}
            <div className="hidden md:flex flex-col items-end pr-12 pt-2">
              <div className="card-glow rounded-xl bg-[#12121f] border border-indigo-500/20 p-5 text-right max-w-xs">
                <div className="flex items-center justify-end gap-2 text-indigo-400 text-sm mb-2">
                  <Calendar size={14} />
                  <span>Nov 2023 – Present</span>
                </div>
                <div className="flex items-center justify-end gap-2 text-slate-400 text-sm">
                  <MapPin size={14} />
                  <span>Bhubaneswar, Odisha</span>
                </div>
                <div className="mt-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium">
                    Currently Working
                  </span>
                </div>
              </div>
            </div>

            {/* Right side — details */}
            <div className="pl-0 md:pl-12">
              <div className="card-glow rounded-2xl bg-[#12121f] border border-indigo-500/20 p-6">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <Briefcase size={18} className="text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Senior  Software Developer</h3>
                    <p className="text-indigo-400 font-medium">RIXO System IT Solutions Pvt. Ltd.</p>
                  </div>
                </div>

                {/* Mobile meta */}
                <div className="md:hidden flex flex-wrap gap-4 mb-5 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={13} /> Nov 2023 – Present
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} /> Bhubaneswar, Odisha
                  </span>
                </div>

                <ul className="space-y-3">
                  {achievements.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="flex gap-3 text-slate-400 text-sm leading-relaxed"
                    >
                      <CheckCircle size={15} className="text-indigo-400 flex-shrink-0 mt-0.5" />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {['React.js', 'NestJS', 'Node.js', 'PostgreSQL', 'Prisma', 'Azure', 'Samsung Tizen', 'Claude AI'].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
