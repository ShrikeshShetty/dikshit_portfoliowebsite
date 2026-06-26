"use client";

import { motion } from 'framer-motion';
import { FaLaptopCode, FaPeopleGroup, FaLanguage, FaGamepad, FaChartLine } from 'react-icons/fa6';

export default function About() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="about" className="min-h-screen py-20 flex flex-col justify-center relative">
      <div className="glow-orb bg-accent-tertiary/10 w-[500px] h-[500px] top-1/4 right-0" />
      
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-light tracking-tight">
          Profile & Expertise
        </h2>
        <p className="text-slate-400 text-lg">A comprehensive look into my skills and background.</p>
      </div>
      
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="bento-grid w-full"
      >
        {/* Main Summary Card */}
        <motion.div variants={item} className="bento-item col-span-4 lg:col-span-2 row-span-2 glass-panel p-8 group flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
              <FaChartLine className="text-2xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Professional Summary</h3>
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              Highly motivated and detail-oriented B.Com graduate seeking an opportunity to work in a growth-oriented company. 
              Passionate about <span className="text-blue-400 font-medium">accounting, taxation, and financial analysis</span>. 
              Equipped with strong communication skills and a disciplined approach to work. Eager to contribute to a dynamic team, 
              adapt quickly to new environments, and continuously improve through hands-on professional experience.
            </p>
          </div>
          <div className="mt-8 flex gap-3 flex-wrap">
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">Analytical Thinker</span>
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">Quick Learner</span>
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">Detail Oriented</span>
          </div>
        </motion.div>

        {/* Technical Skills Card */}
        <motion.div variants={item} className="bento-item col-span-4 lg:col-span-1 glass-panel p-6 group">
          <div className="flex items-center gap-3 mb-4">
            <FaLaptopCode className="text-xl text-blue-500 group-hover:rotate-12 transition-transform" />
            <h3 className="text-lg font-semibold text-white">Technical Skills</h3>
          </div>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li className="flex justify-between items-center"><span className="text-slate-400">Accounting</span> <span className="font-medium text-slate-200">GL, Statements</span></li>
            <li className="flex justify-between items-center"><span className="text-slate-400">Taxation</span> <span className="font-medium text-slate-200">Basic Principles</span></li>
            <li className="flex justify-between items-center"><span className="text-slate-400">Analysis</span> <span className="font-medium text-slate-200">Data Interpretation</span></li>
            <li className="flex justify-between items-center"><span className="text-slate-400">Tools</span> <span className="font-medium text-slate-200">MS Office Suite</span></li>
          </ul>
        </motion.div>

        {/* Core Competencies Card */}
        <motion.div variants={item} className="bento-item col-span-4 lg:col-span-1 glass-panel p-6 group">
          <div className="flex items-center gap-3 mb-4">
            <FaPeopleGroup className="text-xl text-purple-500 group-hover:-rotate-12 transition-transform" />
            <h3 className="text-lg font-semibold text-white">Core Competencies</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Communication', 'Leadership', 'Team Collaboration', 'Time Management', 'Self-Discipline'].map(skill => (
              <span key={skill} className="bg-purple-500/10 text-purple-300 px-3 py-1.5 rounded-md text-xs border border-purple-500/20">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Languages Card */}
        <motion.div variants={item} className="bento-item col-span-4 lg:col-span-1 glass-panel p-6 group flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <FaLanguage className="text-xl text-emerald-500 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-white">Languages</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white/5 p-2 rounded text-center text-slate-300">English</div>
              <div className="bg-white/5 p-2 rounded text-center text-slate-300">Hindi</div>
              <div className="bg-white/5 p-2 rounded text-center text-slate-300">Kannada</div>
              <div className="bg-white/5 p-2 rounded text-center text-slate-300">Tulu</div>
            </div>
          </div>
        </motion.div>

        {/* Interests Card */}
        <motion.div variants={item} className="bento-item col-span-4 lg:col-span-1 glass-panel p-6 group overflow-hidden relative">
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <FaGamepad className="text-xl text-orange-500 group-hover:rotate-45 transition-transform" />
            <h3 className="text-lg font-semibold text-white">Interests</h3>
          </div>
          <ul className="space-y-3 text-slate-300 text-sm relative z-10">
            <li><strong className="text-slate-200">Sports:</strong> Volleyball (fostering teamwork)</li>
            <li><strong className="text-slate-200">Recreation:</strong> Music & Strategy games</li>
          </ul>
          {/* Decorative background element */}
          <div className="absolute -bottom-8 -right-8 text-orange-500/5 text-8xl group-hover:scale-110 transition-transform duration-500">
            <FaGamepad />
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
