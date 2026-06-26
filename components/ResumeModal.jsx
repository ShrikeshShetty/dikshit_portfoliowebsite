"use client";

import { motion, AnimatePresence } from 'framer-motion';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 sm:p-8">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl h-[85vh] glass-card flex flex-col p-2 sm:p-4 z-10"
        >
          <button 
            onClick={onClose}
            className="absolute -top-4 -right-4 w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center text-xl shadow-lg transition-colors z-20"
          >
            &times;
          </button>
          
          <div className="flex-grow w-full h-full bg-white rounded-lg overflow-hidden">
            <iframe 
              src="/resume/Dikshit Shetty - Resume.pdf" 
              className="w-full h-full border-none"
              title="Dikshit Shetty Resume"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
