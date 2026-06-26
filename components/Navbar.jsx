"use client";

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

    const navItems = [
      { name: 'About', id: 'about' },
      { name: 'Projects', id: 'projects' },
      { name: 'Education', id: 'education' },
      { name: 'Contact', id: 'contact' }
    ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full px-[5%] py-6 flex justify-between items-center z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f172a]/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent'}`}
    >
      <div className="text-2xl font-bold text-gradient tracking-tight">Portfolio Website</div>
      
      <ul className="hidden md:flex gap-8 list-none">
        {navItems.map((item) => (
          <li key={item.name}>
            <a 
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="text-slate-100 no-underline font-medium relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
