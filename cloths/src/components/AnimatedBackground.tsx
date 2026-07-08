'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedBackgroundProps {
  page: 'landing' | 'customer' | 'salesperson' | 'owner' | 'login';
}

export default function AnimatedBackground({ page }: AnimatedBackgroundProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (page === 'landing') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-transparent">
        {/* Luxury animated mesh gradient */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_30%,#3b0764_0%,transparent_50%),radial-gradient(circle_at_80%_70%,#0f172a_0%,transparent_50%)] animate-[bg-glow-flow_25s_ease_infinite]" />
        
        {/* Floating light particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-primary/20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              willChange: 'transform, opacity'
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 6 + Math.random() * 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>
    );
  }

  if (page === 'customer') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-gradient-to-tr from-[#FAF7F0] via-[#F8F5EE] to-[#F5EAD4]/35">
        {/* Soft fashion-inspired abstract shapes */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.06, 1],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-[15%] -left-[15%] w-[60%] aspect-square rounded-full bg-gradient-to-br from-amber-200/10 to-transparent blur-3xl"
          style={{ willChange: 'transform' }}
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -bottom-[15%] -right-[15%] w-[70%] aspect-square rounded-full bg-gradient-to-tl from-slate-200/25 to-transparent blur-3xl"
          style={{ willChange: 'transform' }}
        />
        
        {/* Floating glass elements */}
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-white/60 bg-white/20 backdrop-blur-md rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
            style={{
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
              willChange: 'transform'
            }}
            animate={{
              y: [0, 20, 0],
              rotate: [0, 6, 0],
            }}
            transition={{
              duration: 9 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    );
  }

  if (page === 'salesperson') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-gradient-to-br from-zinc-950 via-slate-950 to-zinc-900">
        {/* Premium backlighting & mesh glow circles */}
        <div 
          className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-pulse" 
          style={{ animationDuration: '9s', willChange: 'opacity' }} 
        />
        <div 
          className="absolute bottom-[20%] left-[10%] w-[500px] h-[500px] bg-zinc-800/15 rounded-full blur-[120px] animate-pulse" 
          style={{ animationDuration: '12s', willChange: 'opacity' }} 
        />
      </div>
    );
  }

  if (page === 'owner') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-gradient-to-tr from-zinc-950 via-blue-950/20 to-zinc-900">
        {/* Data-inspired grid background & soft business particles */}
        <div 
          className="absolute inset-0 opacity-[0.03] grid-drift-bg"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #d4af37 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }}
        />
        
        {/* Glowing beams / charts nodes look */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-500/30 shadow-[0_0_8px_rgba(212,175,55,0.4)]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              willChange: 'transform, opacity'
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.15, 0.6, 0.15],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    );
  }

  if (page === 'login') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-zinc-950">
        {/* Luxury animated mesh gradient for login page */}
        <div 
          className="absolute -top-1/4 -left-1/4 w-[80%] aspect-square bg-primary/5 rounded-full blur-[140px] animate-pulse" 
          style={{ animationDuration: '14s', willChange: 'opacity' }} 
        />
        <div 
          className="absolute -bottom-1/4 -right-1/4 w-[80%] aspect-square bg-amber-500/5 rounded-full blur-[140px] animate-pulse" 
          style={{ animationDuration: '11s', willChange: 'opacity' }} 
        />
      </div>
    );
  }

  return null;
}
