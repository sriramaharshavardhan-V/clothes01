'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

interface CountUpProps {
  value: string;
  duration?: number; // duration in seconds
}

export default function CountUp({ value, duration = 1.5 }: CountUpProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const numericMatch = value.match(/[\d,.]+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const rawNumStr = numericMatch[0];
    const numClean = parseFloat(rawNumStr.replace(/,/g, ''));
    
    if (isNaN(numClean)) {
      setDisplayValue(value);
      return;
    }

    const isPercent = value.includes('%');
    const isPlus = value.includes('+');
    const hasDecimals = rawNumStr.includes('.');
    const decimalPlaces = hasDecimals ? rawNumStr.split('.')[1].length : 0;

    const end = numClean;
    const startTime = performance.now();

    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentVal = easeProgress * end;

      let formattedVal = '';
      if (hasDecimals) {
        formattedVal = currentVal.toFixed(decimalPlaces);
      } else {
        formattedVal = Math.floor(currentVal).toLocaleString();
      }

      let suffix = '';
      if (isPlus) suffix += '+';
      if (isPercent) suffix += '%';

      setDisplayValue(formattedVal + suffix);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration, isInView]);

  return <span ref={ref}>{displayValue}</span>;
}
