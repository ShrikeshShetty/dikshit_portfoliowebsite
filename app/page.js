"use client";

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaLocationDot, FaArrowRight } from 'react-icons/fa6';
import Background from '@/components/Background';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import ResumeModal from '@/components/ResumeModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Background />
      <Navbar />
      
      <main className="px-[5%] max-w-[1200px] mx-auto pb-10">
        <Hero onViewResume={() => setIsModalOpen(true)} />
        <About />
        <Projects />
        <Education />
        
        {/* Modern Contact Section */}
        <section id="contact" className="py-20 flex flex-col justify-center relative">
          <div className="glass-panel p-10 md:p-16 rounded-[2rem] text-center relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[80px] -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[80px] -z-10 -translate-x-1/2 translate-y-1/2" />
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
              Let's Build Something <span className="text-gradient">Together</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-12">
              Feel free to reach out for collaborations, opportunities, or just a quick chat. 
              I'm currently looking for new roles in Finance and Accounting.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
              <a href="mailto:dikshitshetty5921j@gmail.com" className="group glass-panel border border-white/10 hover:border-blue-500/50 p-6 flex items-center justify-center gap-4 transition-all duration-300 min-w-[280px]">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FaEnvelope className="text-xl" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-400">Email Me</div>
                  <div className="text-slate-200 font-medium group-hover:text-blue-300 transition-colors">dikshitshetty5921j@gmail.com</div>
                </div>
              </a>

              <a href="tel:+919987722538" className="group glass-panel border border-white/10 hover:border-purple-500/50 p-6 flex items-center justify-center gap-4 transition-all duration-300 min-w-[280px]">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FaPhone className="text-xl" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-slate-400">Call Me</div>
                  <div className="text-slate-200 font-medium group-hover:text-purple-300 transition-colors">+91 99877 22538</div>
                </div>
              </a>
            </div>

            <div className="inline-flex items-center gap-2 text-slate-400">
              <FaLocationDot className="text-blue-500" />
              <span>Mundkur Village, Karkala Taluk, Udupi District, 576121</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-center py-8 border-t border-white/5 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Dikshit Shetty. All Rights Reserved.</p>
      </footer>

      {isModalOpen && <ResumeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
