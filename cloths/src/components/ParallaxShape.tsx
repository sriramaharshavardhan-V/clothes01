'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxShapeProps {
  children?: React.ReactNode;
  className?: string;
  yOffset?: number; // displacement range in pixels
}

export default function ParallaxShape({ children, className = '', yOffset = 120 }: ParallaxShapeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-yOffset, yOffset]);

  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
