'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function FloatingSculptures() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Scroll mapping for interactive parallax shifts
  const yShift1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const yShift2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yShift3 = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const yShift4 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      
      {/* 1. Luxury Gold Ring (Top Left) */}
      <motion.div
        style={{ y: yShift1 }}
        className="absolute top-[12%] left-[8%] w-[180px] h-[180px]"
      >
        <motion.svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_20px_40px_rgba(212,175,55,0.18)]"
          animate={{
            rotate: [0, 360],
            y: [0, 12, 0]
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <defs>
            <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="35%" stopColor="#d4af37" />
              <stop offset="65%" stopColor="#a16207" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
          </defs>
          {/* Outter Ring */}
          <circle cx="50" cy="50" r="40" stroke="url(#goldRing)" strokeWidth="6" fill="transparent" />
          {/* Inner accent ring */}
          <circle cx="50" cy="50" r="32" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="transparent" />
        </motion.svg>
      </motion.div>

      {/* 2. Glass Sphere (Middle Right) */}
      <motion.div
        style={{ y: yShift2 }}
        className="absolute top-[38%] right-[10%] w-[150px] h-[150px]"
      >
        <motion.div
          className="w-full h-full rounded-full border border-white/30 bg-gradient-to-tr from-white/10 to-white/30 backdrop-blur-lg shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_4px_20px_rgba(255,255,255,0.4)]"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.03, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* 3. Wavy Silk Ribbon (Bottom Left) */}
      <motion.div
        style={{ y: yShift3 }}
        className="absolute bottom-[20%] left-[5%] w-[320px] h-[160px] opacity-40"
      >
        <svg
          viewBox="0 0 200 100"
          className="w-full h-full silk-wave-anim"
        >
          <defs>
            <linearGradient id="silkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#fef08a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#a16207" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M10,80 Q50,10 90,60 T180,20"
            fill="none"
            stroke="url(#silkGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* 4. Champagne Crystal Pyramid (Top Right) */}
      <motion.div
        style={{ y: yShift4 }}
        className="absolute top-[18%] right-[15%] w-[120px] h-[120px]"
      >
        <motion.svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_15px_30px_rgba(212,175,55,0.12)]"
          animate={{
            rotateY: [0, 360],
            y: [0, 10, 0]
          }}
          transition={{
            rotateY: { duration: 18, repeat: Infinity, ease: "linear" },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <defs>
            <linearGradient id="crystalSide" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#faf7f0" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#eedcb3" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="crystalBase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#a16207" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          {/* Top points */}
          <polygon points="50,15 15,65 50,85" fill="url(#crystalSide)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <polygon points="50,15 50,85 85,65" fill="url(#crystalBase)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
        </motion.svg>
      </motion.div>

      {/* 5. Isometric Rounded Gold Cube (Bottom Right) */}
      <motion.div
        style={{ y: yShift1 }}
        className="absolute bottom-[10%] right-[12%] w-[130px] h-[130px]"
      >
        <motion.svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_18px_35px_rgba(212,175,55,0.15)]"
          animate={{
            rotate: [0, -360],
            y: [0, -12, 0]
          }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <defs>
            <linearGradient id="cubeTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
            <linearGradient id="cubeSide" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
          </defs>
          {/* Isometric Cube Faces */}
          <polygon points="50,20 80,35 50,50 20,35" fill="url(#cubeTop)" />
          <polygon points="20,35 50,50 50,85 20,70" fill="url(#cubeSide)" />
          <polygon points="80,35 50,50 50,85 80,70" fill="url(#cubeTop)" opacity="0.8" />
        </motion.svg>
      </motion.div>

    </div>
  );
}
