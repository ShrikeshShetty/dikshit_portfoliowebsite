"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaChartPie, FaArrowRight } from 'react-icons/fa6';

export default function Hero({ onViewResume }) {
  return (
    <section id="hero" className="min-h-screen pt-[120px] pb-10 flex flex-col justify-center relative">
      {/* Background Orbs */}
      <div className="glow-orb bg-blue-600/20 w-[400px] h-[400px] top-20 left-[-100px]" />
      <div className="glow-orb bg-purple-600/20 w-[300px] h-[300px] bottom-10 right-[-50px]" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Column: Typography & CTAs */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start space-y-6"
        >
          <div className="inline-block px-4 py-2 rounded-full glass-panel border-white/10 text-sm font-medium text-blue-300 mb-2">
            🚀 Open to New Opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white">
            Hi, I'm <br />
            <span className="text-gradient">Dikshit Shetty</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-lg">
            A detail-oriented <span className="text-slate-200 font-medium">B.COM Graduate</span> specializing in Finance, Accounting, and Business Strategy.
          </p>
          
          <div className="flex gap-4 pt-4 w-full sm:w-auto flex-col sm:flex-row">
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full text-lg font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Let's Talk
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button 
              onClick={onViewResume}
              className="px-8 py-4 rounded-full text-lg font-semibold bg-transparent text-slate-200 border border-slate-700 hover:bg-slate-800 transition-all duration-300 flex items-center justify-center"
            >
              View Resume
            </button>
          </div>
        </motion.div>

        {/* Right Column: Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative h-[500px] w-full flex items-center justify-center lg:justify-end"
        >
          {/* Main Image Card */}
          <div className="relative w-72 h-96 lg:w-80 lg:h-[26rem] glass-panel p-2 z-10 rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-full rounded-2xl overflow-hidden relative bg-slate-800">
              <Image 
                src="/image/dikshit.png" 
                alt="Dikshit Shetty" 
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80" />
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div 
            className="absolute top-10 right-10 lg:right-0 glass-panel p-4 flex items-center gap-3 z-20 animate-float"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
              <FaChartPie className="text-xl" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Specialization</p>
              <p className="text-sm font-semibold text-slate-200">Financial Analysis</p>
            </div>
          </motion.div>

          <motion.div 
            className="absolute bottom-20 left-10 lg:left-10 glass-panel p-4 flex items-center gap-3 z-20 animate-float-delayed"
          >
            <div className="text-3xl font-bold text-gradient">67%</div>
            <div className="text-xs text-slate-400 leading-tight">
              B.Com <br/> Graduation Score
            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}
