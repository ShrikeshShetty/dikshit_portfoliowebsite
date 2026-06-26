"use client";

import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool } from 'react-icons/fa6';

export default function Education() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const educationData = [
    {
      period: "2022 - 2025",
      degree: "Bachelor of Commerce (B.Com)",
      institution: "Mulki Sunder Ram Shetty College, Shirva",
      description: "Completed comprehensive coursework in Accounting, Taxation, and Business Law.",
      score: "67%",
      icon: <FaGraduationCap className="text-3xl" />,
      color: "blue"
    },
    {
      period: "2021 - 2022",
      degree: "Pre-University Course (PUC)",
      institution: "Dr NSAM PU College, Nitte (574110)",
      description: "",
      score: "75%",
      icon: <FaSchool className="text-2xl" />,
      color: "purple"
    },
    {
      period: "Graduated 2020",
      degree: "SSLC",
      institution: "Smt Radhikabai Meghe Vidyalaya, Navi Mumbai (400708)",
      description: "",
      score: "84%",
      icon: <FaSchool className="text-2xl" />,
      color: "emerald"
    }
  ];

  return (
    <section id="education" className="min-h-screen py-20 flex flex-col justify-center relative">
      <div className="glow-orb bg-purple-500/10 w-[500px] h-[500px] bottom-10 right-[-100px]" />

      <div className="mb-16 md:flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-light tracking-tight">
            Education
          </h2>
          <p className="text-slate-400 text-lg max-w-lg">
            My academic journey and foundational learning.
          </p>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Featured Latest Education */}
        <motion.div variants={item} className="md:col-span-3 glass-panel p-8 md:p-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl text-blue-500 group-hover:scale-110 transition-transform duration-500">
            <FaGraduationCap />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 justify-between items-start md:items-center">
            <div className="flex-1">
              <div className="inline-block px-4 py-2 rounded-full bg-blue-500/20 text-blue-300 font-semibold mb-4 text-sm border border-blue-500/20">
                {educationData[0].period}
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{educationData[0].degree}</h3>
              <h4 className="text-xl text-slate-300 mb-4">{educationData[0].institution}</h4>
              <p className="text-slate-400 max-w-xl font-light">{educationData[0].description}</p>
            </div>
            
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-center min-w-[150px]">
              <div className="text-sm text-slate-400 mb-1">Graduation Score</div>
              <div className="text-4xl font-bold text-blue-400">{educationData[0].score}</div>
            </div>
          </div>
        </motion.div>

        {/* Previous Education */}
        <motion.div variants={item} className="glass-panel p-8 group relative overflow-hidden">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
            {educationData[1].icon}
          </div>
          <div className="text-sm text-purple-400 font-medium mb-2">{educationData[1].period}</div>
          <h3 className="text-xl font-bold text-white mb-2">{educationData[1].degree}</h3>
          <h4 className="text-sm text-slate-400 mb-6 flex-grow">{educationData[1].institution}</h4>
          
          <div className="mt-auto inline-block px-4 py-2 bg-white/5 rounded-lg border border-white/10">
            <span className="text-slate-400 text-sm">Score: </span>
            <span className="text-purple-300 font-bold">{educationData[1].score}</span>
          </div>
        </motion.div>

        <motion.div variants={item} className="glass-panel p-8 group relative overflow-hidden">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
            {educationData[2].icon}
          </div>
          <div className="text-sm text-emerald-400 font-medium mb-2">{educationData[2].period}</div>
          <h3 className="text-xl font-bold text-white mb-2">{educationData[2].degree}</h3>
          <h4 className="text-sm text-slate-400 mb-6 flex-grow">{educationData[2].institution}</h4>
          
          <div className="mt-auto inline-block px-4 py-2 bg-white/5 rounded-lg border border-white/10">
            <span className="text-slate-400 text-sm">Score: </span>
            <span className="text-emerald-300 font-bold">{educationData[2].score}</span>
          </div>
        </motion.div>
        
        {/* Placeholder for alignment if needed, or we just leave it as 2 items on the bottom */}
        <motion.div variants={item} className="glass-panel p-8 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-transparent">
          <p className="text-slate-500 italic text-center px-4">
            "Continuous learning and academic excellence as a foundation for professional success."
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
