'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { MapPin, Mail, Phone, Calendar, Briefcase, Download } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: 3, suffix: '+', color: 'from-indigo-500 to-violet-500' },
  { label: 'Projects Delivered', value: 15, suffix: '+', color: 'from-violet-500 to-cyan-500' },
  { label: 'Technologies', value: 20, suffix: '+', color: 'from-cyan-500 to-indigo-500' },
  { label: 'Happy Clients', value: 8, suffix: '+', color: 'from-indigo-500 to-pink-500' },
];

const details = [
  { icon: MapPin, text: 'Bhubaneswar, India' },
  { icon: Mail, text: 'mrtmanas74@gmail.com', href: 'mailto:mrtmanas74@gmail.com' },
  { icon: Phone, text: '+91 7327062131', href: 'tel:+917327062131' },
  { icon: Calendar, text: 'Available Now' },
  { icon: Briefcase, text: 'Senior Software Developer @ RIXO Systems' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = Math.ceil(duration / target);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0d0d1a]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Get To Know</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left — avatar + stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Avatar with animated gradient border */}
            <div className="relative w-56 h-56 mx-auto mb-10">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 animate-spin-slow p-[2px] rounded-2xl">
                <div className="w-full h-full rounded-2xl bg-[#0d0d1a]" />
              </div>
              <div className="absolute inset-[3px] rounded-2xl overflow-hidden">
                <Image
                  src="/Manas.jpeg"
                  alt="Manas Ranjan Tripathy"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-lg"
              >
                Available ✓
              </motion.div>
            </div>

            {/* Stats grid with count-up */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ label, value, suffix, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="card-glow rounded-xl bg-[#12121f] border border-indigo-500/20 p-5 text-center cursor-default"
                >
                  <p className={`text-3xl font-black bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                    <CountUp target={value} suffix={suffix} />
                  </p>
                  <p className="text-slate-400 text-xs mt-1.5 font-medium">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — bio + details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-4">
              About Me
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug">
              Full-Stack Developer building <span className="gradient-text">modern web experiences</span>
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              I&apos;m an innovative MERN Stack Developer with 3+ years of experience, passionate about crafting scalable solutions and driving digital transformation. I excel in full-stack development, API integrations, and dynamic UI/UX design.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              From responsive React interfaces with Redux state management to robust Node.js APIs and GraphQL integrations — I thrive at making the frontend and backend work in perfect harmony. Currently contributing as a Senior Software Developer at RIXO System IT Solutions, Bhubaneswar.
            </p>

            {/* Detail items */}
            <ul className="space-y-2.5 mb-8">
              {details.map(({ icon: Icon, text, href }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 text-slate-300"
                >
                  <span className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center flex-shrink-0 border border-indigo-500/20">
                    <Icon size={14} className="text-indigo-400" />
                  </span>
                  {href ? (
                    <a href={href} className="hover:text-indigo-400 transition-colors text-sm">
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm">{text}</span>
                  )}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5"
              >
                Let&apos;s Connect
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/10 font-semibold transition-all duration-300"
              >
                <Download size={15} /> My Work
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
