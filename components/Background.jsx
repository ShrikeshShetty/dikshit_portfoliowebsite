"use client";

import { motion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Background() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const springConfig = { damping: 25, stiffness: 50 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize between -0.5 and 0.5
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-[radial-gradient(circle_at_center,_#0f172a_0%,_#020617_100%)]">
      <motion.div 
        className="absolute w-[50vw] h-[50vw] rounded-full blur-[80px] opacity-50 bg-[radial-gradient(circle,_rgba(59,130,246,0.3)_0%,_rgba(0,0,0,0)_70%)]"
        style={{
          top: '-10%',
          left: '-10%',
          x: useSpring(mouseX, { damping: 40, stiffness: 20, mass: 2 }),
          y: useSpring(mouseY, { damping: 40, stiffness: 20, mass: 2 }),
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div 
        className="absolute w-[60vw] h-[60vw] rounded-full blur-[80px] opacity-40 bg-[radial-gradient(circle,_rgba(139,92,246,0.2)_0%,_rgba(0,0,0,0)_70%)]"
        style={{
          bottom: '-10%',
          right: '-10%',
          x: useSpring(mouseX, { damping: 40, stiffness: 20, mass: 2 }),
          y: useSpring(mouseY, { damping: 40, stiffness: 20, mass: 2 }),
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
      />
    </div>
  );
}
