'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const education = [
  {
    degree: 'MCA (Master of Computer Applications)',
    institution: 'GITA Autonomous College, Bhubaneswar',
    university: 'Biju Pattnaik University of Technology',
    period: 'Nov 2021 – Nov 2023',
    score: '8.25 CGPA',
    type: 'PG',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    degree: 'BSc Chemistry',
    institution: 'Focus College of Science, Angul',
    university: 'Utkal University',
    period: 'Jul 2018 – Jul 2021',
    score: '8.59 CGPA',
    type: 'UG',
    color: 'from-violet-500 to-cyan-500',
  },
  {
    degree: '+2 Science',
    institution: 'Government Junior College, Angul',
    university: 'CHSE, Odisha',
    period: 'Jun 2016 – May 2018',
    score: '69.17%',
    type: '+2',
    color: 'from-cyan-500 to-indigo-500',
  },
  {
    degree: '10th Standard',
    institution: 'Panchayat High School, Fulpada',
    university: 'BSE, Odisha',
    period: 'Apr 2015 – Apr 2016',
    score: '80.83%',
    type: '10th',
    color: 'from-indigo-600 to-violet-600',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-[#0d0d1a]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">Academic</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map(({ degree, institution, university, period, score, type, color }, i) => (
            <motion.div
              key={degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="card-glow rounded-2xl bg-[#12121f] border border-indigo-500/20 overflow-hidden"
            >
              <div className={`h-1 bg-gradient-to-r ${color}`} />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 text-white font-bold text-sm`}
                  >
                    {type}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-white mb-1 leading-tight">{degree}</h3>
                    <p className="text-indigo-300 text-sm font-medium mb-1">{institution}</p>
                    <p className="text-slate-500 text-xs mb-3">{university}</p>

                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="flex items-center gap-1.5 text-slate-400 text-xs">
                        <Calendar size={12} />
                        {period}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold">
                        <Award size={12} className="text-indigo-400" />
                        <span className={`bg-gradient-to-r ${color} bg-clip-text text-transparent`}>{score}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
