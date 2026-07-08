'use client';

import React, { useState, useEffect } from 'react';
import { Shirt } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackText?: string;
  category?: string;
  gender?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  className,
  fallbackText,
  category,
  gender,
  ...props
}: ImageWithFallbackProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
  }, [src]);

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  if (error || !src) {
    return (
      <div 
        className={`w-full h-full flex flex-col items-center justify-center p-6 bg-zinc-900 border border-zinc-850 rounded-2xl relative select-none ${className || ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/20 to-zinc-900/10 opacity-70 pointer-events-none" />
        <div className="flex flex-col items-center text-center gap-3.5 z-10 max-w-[85%]">
          <div className="p-3.5 rounded-full bg-zinc-950/80 border border-white/5 text-zinc-500 flex items-center justify-center shadow-lg">
            <Shirt className="w-6 h-6 text-primary/70" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-primary/80 mb-0.5">AURA Showroom</p>
            <h4 className="text-xs font-bold text-zinc-300 line-clamp-1">
              {fallbackText || alt || 'Premium Apparel'}
            </h4>
            {category && (
              <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-zinc-950 border border-white/5 text-[8px] font-black text-zinc-400 uppercase tracking-wider">
                {gender ? `${gender} • ` : ''}{category}
              </span>
            )}
            <p className="text-[9px] text-zinc-500 font-semibold mt-3 italic uppercase tracking-wider">Image Not Available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {loading && (
        <div className="absolute inset-0 w-full h-full skeleton-loader" />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'} ${className || ''}`}
        {...props}
      />
    </div>
  );
}
