"use client";

import { motion } from 'framer-motion';
import { FaLaptopCode, FaPeopleGroup, FaLanguage } from 'react-icons/fa6';

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="min-h-screen pt-[100px] flex flex-col justify-center">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-12 text-gradient-light"
      >
        Skills & Competencies
      </motion.h2>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <motion.div variants={item} className="glass-card">
          <h3 className="flex items-center gap-3 text-xl font-semibold mb-6 pb-2 border-b border-white/10 text-slate-100">
            <FaLaptopCode className="text-blue-500" /> Technical Skills
          </h3>
          <ul className="space-y-4 text-slate-300">
            <li><strong className="text-white">Accounting Principles:</strong> General Ledger, Financial Statements</li>
            <li><strong className="text-white">Tools:</strong> Microsoft Word, Excel, PowerPoint</li>
            <li><strong className="text-white">Taxation:</strong> Basic Tax Principles</li>
            <li><strong className="text-white">Analysis:</strong> Financial Data Interpretation</li>
          </ul>
        </motion.div>

        <motion.div variants={item} className="glass-card">
          <h3 className="flex items-center gap-3 text-xl font-semibold mb-6 pb-2 border-b border-white/10 text-slate-100">
            <FaPeopleGroup className="text-purple-500" /> Core Competencies
          </h3>
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">✓</span> Effective Communication
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">✓</span> Leadership & Team Collaboration
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">✓</span> Time Management
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 mt-1">✓</span> Self-Discipline & Active Learner
            </li>
          </ul>
        </motion.div>

        <motion.div variants={item} className="glass-card flex flex-col">
          <h3 className="flex items-center gap-3 text-xl font-semibold mb-6 pb-2 border-b border-white/10 text-slate-100">
            <FaLanguage className="text-blue-400" /> Languages & Interests
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-white/5 px-3 py-1 rounded-full text-sm border border-white/10 text-slate-300">English</span>
            <span className="bg-white/5 px-3 py-1 rounded-full text-sm border border-white/10 text-slate-300">Hindi</span>
            <span className="bg-white/5 px-3 py-1 rounded-full text-sm border border-white/10 text-slate-300">Kannada</span>
            <span className="bg-white/5 px-3 py-1 rounded-full text-sm border border-white/10 text-slate-300">Tulu</span>
          </div>
          <h4 className="text-lg font-semibold text-slate-100 mb-4">Activities</h4>
          <ul className="space-y-3 text-slate-300 text-sm flex-grow">
            <li><strong className="text-white">Sports:</strong> Active participant in Volleyball games, fostering teamwork.</li>
            <li><strong className="text-white">Recreation:</strong> Listening to music and playing online strategy games.</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
