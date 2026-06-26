"use client";

import { motion } from 'framer-motion';
import { FaChartLine, FaFileInvoiceDollar, FaArrowRight } from 'react-icons/fa6';

export default function Projects() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="min-h-screen py-20 flex flex-col justify-center relative">
      <div className="glow-orb bg-blue-500/10 w-[600px] h-[600px] top-1/2 left-[-200px]" />

      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient-light tracking-tight">
          Academic Projects
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Practical applications of accounting principles, financial modeling, and taxation research.
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full"
      >
        <motion.div variants={item} className="glass-panel p-8 group relative overflow-hidden flex flex-col min-h-[350px]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150" />
          
          <div className="text-4xl text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300 transform origin-left">
            <FaChartLine />
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors duration-300">
            Financial Statement Analysis
          </h3>
          
          <ul className="list-disc list-outside ml-5 text-slate-300 mb-8 flex-grow space-y-2 font-light">
            <li>Conducted an in-depth analysis of financial statements to evaluate business performance and profitability.</li>
            <li>Utilized ratio analysis and trend analysis to present actionable insights for hypothetical companies.</li>
          </ul>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="bg-slate-800/50 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-700">Accounting</span>
            <span className="bg-slate-800/50 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-700">Financial Modeling</span>
            <span className="bg-slate-800/50 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-700">MS Excel</span>
          </div>
          
          {/* Subtle Hover Effect Line */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
        </motion.div>

        <motion.div variants={item} className="glass-panel p-8 group relative overflow-hidden flex flex-col min-h-[350px]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150" />
          
          <div className="text-4xl text-purple-400 mb-6 group-hover:scale-110 transition-transform duration-300 transform origin-left">
            <FaFileInvoiceDollar />
          </div>
          
          <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-300 transition-colors duration-300">
            Study on Modern Taxation
          </h3>
          
          <ul className="list-disc list-outside ml-5 text-slate-300 mb-8 flex-grow space-y-2 font-light">
            <li>Researched and compiled data on the impact of modern taxation systems on small and medium businesses.</li>
            <li>Prepared detailed reports and presentations summarizing key findings.</li>
          </ul>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="bg-slate-800/50 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-700">Taxation</span>
            <span className="bg-slate-800/50 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-700">Research</span>
            <span className="bg-slate-800/50 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-700">MS PowerPoint</span>
          </div>
          
          {/* Subtle Hover Effect Line */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-purple-500 transition-all duration-500 group-hover:w-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
