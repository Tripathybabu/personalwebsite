'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const featured = [
  { name: 'React.js', level: 90, color: '#6366f1', track: '#1e1b4b', tag: 'Expert' },
  { name: 'Node.js', level: 85, color: '#8b5cf6', track: '#2e1065', tag: 'Advanced' },
  { name: 'Next.js', level: 85, color: '#06b6d4', track: '#083344', tag: 'Advanced' },
  { name: 'MongoDB', level: 82, color: '#10b981', track: '#052e16', tag: 'Advanced' },
];

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '25+', label: 'Technologies' },
  { value: '10+', label: 'Projects Shipped' },
  { value: '100%', label: 'Full Stack' },
];

const skillGroups = [
  {
    category: 'Frontend',
    icon: '⚡',
    color: 'from-indigo-500 to-violet-500',
    border: 'border-indigo-500/30',
    glow: 'shadow-indigo-500/20',
    skills: ['React.js', 'Next.js', 'Angular 14', 'Redux', 'Vite', 'Tailwind CSS', 'Material UI'],
  },
  {
    category: 'Backend',
    icon: '🚀',
    color: 'from-violet-500 to-cyan-500',
    border: 'border-violet-500/30',
    glow: 'shadow-violet-500/20',
    skills: ['Node.js', 'NestJS', 'Express.js', 'GraphQL', 'REST APIs', 'JWT + RBAC', 'Prisma ORM'],
  },
  {
    category: 'Database & Cloud',
    icon: '🗄️',
    color: 'from-cyan-500 to-emerald-500',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/20',
    skills: ['PostgreSQL', 'MongoDB', 'Azure Blob', 'AWS S3', 'Supabase', 'GitHub Actions'],
  },
  {
    category: 'Tools & AI',
    icon: '🤖',
    color: 'from-emerald-500 to-indigo-500',
    border: 'border-emerald-500/30',
    glow: 'shadow-emerald-500/20',
    skills: ['Claude AI', 'OpenAI Codex', 'Samsung Tizen', 'Stripe', 'Git', 'TypeScript', 'Figma'],
  },
];

const SIZE = 120;
const STROKE = 9;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const tagColor: Record<string, string> = {
  Expert: 'text-indigo-400 border-indigo-500/40 bg-indigo-500/10',
  Advanced: 'text-violet-400 border-violet-500/40 bg-violet-500/10',
};

function CircleRing({
  name, level, color, track, tag,
}: { name: string; level: number; color: string; track: string; tag: string }) {
  const ref = useRef<SVGCircleElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true });
  const offset = CIRCUMFERENCE - (inView ? level / 100 : 0) * CIRCUMFERENCE;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="flex flex-col items-center gap-3 cursor-default"
    >
      <div className="relative">
        <svg width={SIZE} height={SIZE} className="-rotate-90">
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke={track} strokeWidth={STROKE} />
          <circle
            ref={ref}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={color}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            style={{ transition: inView ? 'stroke-dashoffset 1.4s cubic-bezier(0.34,1.56,0.64,1)' : 'none' }}
            filter={`drop-shadow(0 0 8px ${color}90)`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-black text-white">{level}%</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-slate-200 text-sm font-semibold text-center leading-tight">{name}</span>
        <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${tagColor[tag] ?? 'text-slate-400 border-slate-500/40 bg-slate-500/10'}`}>
          {tag}
        </span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Technologies I Master</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Experience stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
        >
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -3, scale: 1.03 }}
              className="rounded-xl bg-[#12121f] border border-slate-800/80 p-4 text-center"
            >
              <p className="text-2xl font-black gradient-text mb-1">{value}</p>
              <p className="text-slate-600 text-xs uppercase tracking-wide">{label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Circular rings — top 4 skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-glow rounded-2xl bg-[#12121f] border border-indigo-500/20 p-8 mb-10"
        >
          <p className="text-center text-slate-500 text-xs uppercase tracking-widest mb-8">
            Core Proficiency — Used at RIXO Systems
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 justify-items-center">
            {featured.map((s) => (
              <CircleRing key={s.name} {...s} />
            ))}
          </div>
        </motion.div>

        {/* Skill category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {skillGroups.map(({ category, icon, color, border, glow, skills }, ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`rounded-2xl bg-[#12121f] border ${border} p-5 shadow-lg ${glow} card-glow`}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{icon}</span>
                <h3 className={`font-bold text-sm bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                  {category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: ci * 0.1 + si * 0.05 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/80 border border-slate-700/60 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-slate-700 text-[10px] uppercase tracking-wide">{skills.length} tools</span>
                <span className="text-slate-700 text-[10px]">Production-ready</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating badge cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-slate-600 text-xs uppercase tracking-widest mb-5">Full Tech Stack</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              'React.js', 'Next.js', 'Node.js', 'NestJS', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Prisma ORM',
              'Redux', 'GraphQL', 'Angular 14', 'Vite', 'Tailwind CSS', 'Material UI', 'Git', 'JWT + RBAC',
              'REST APIs', 'Express.js', 'Azure Blob', 'AWS S3', 'Stripe', 'Samsung Tizen', 'Claude AI', 'Codex',
              'GitHub Actions',
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ scale: 1.14, y: -4 }}
                className="px-4 py-2 rounded-full border border-indigo-500/25 bg-indigo-500/8 text-indigo-300 text-sm font-medium cursor-default transition-all hover:border-indigo-400 hover:bg-indigo-500/15 hover:shadow-md hover:shadow-indigo-500/20"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
