'use client';

import React, { useState } from 'react';
import { Heart, MapPin, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';
import ImageWithFallback from './ImageWithFallback';

interface Product {
  _id: string;
  name: string;
  brand: string;
  type: string;
  category: string; // Gender
  fabric: string;
  description: string;
  price: number;
  discount: number;
  stock: number;
  floor: number;
  rack: string;
  images?: string[];
  isNewArrival?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
}

interface PremiumProductCardProps {
  product: Product;
  isFav: boolean;
  onFavoriteToggle: (productId: string, e: React.MouseEvent) => void;
  onClick: () => void;
  index: number;
  theme?: 'light' | 'dark';
}

export default function PremiumProductCard({
  product,
  isFav,
  onFavoriteToggle,
  onClick,
  index,
  theme = 'dark'
}: PremiumProductCardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const discountPrice = product.price * (1 - (product.discount || 0) / 100);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const pctX = (mouseX / width) * 100;
    const pctY = (mouseY / height) * 100;
    setGlarePos({ x: pctX, y: pctY });

    const rX = -((mouseY - height / 2) / (height / 2)) * 8;
    const rY = ((mouseX - width / 2) / (width / 2)) * 8;
    setRotateX(rX);
    setRotateY(rY);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: Math.min(index * 0.05, 0.4)
      }
    }
  };

  const isLight = theme === 'light';

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col justify-between h-full backdrop-blur-md rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer perspective-1000 preserve-3d ${
        isLight
          ? 'bg-white/75 border-zinc-200/70 hover:border-primary/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]'
          : 'bg-zinc-900/40 border-white/5 hover:border-primary/30 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)]'
      }`}
      style={{
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${isHovered ? '-6px' : '0px'})`,
        willChange: 'transform, box-shadow'
      }}
    >
      {/* Glare overlay */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none z-15 opacity-30 mix-blend-color-dodge transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(212, 175, 55, ${isLight ? 0.12 : 0.2}) 0%, transparent 60%)`,
          }}
        />
      )}

      {/* Shine Sweep */}
      <div className="absolute inset-0 pointer-events-none z-20 shine-effect" />

      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 backface-hidden">
        {product.isNewArrival && (
          <span className="px-2.5 py-0.5 rounded bg-primary text-[8px] font-black text-zinc-950 uppercase tracking-widest shadow-md">
            New Arrival
          </span>
        )}
        {product.isTrending && (
          <span className="px-2.5 py-0.5 rounded bg-emerald-500 text-[8px] font-black text-zinc-950 uppercase tracking-widest shadow-md">
            Trending
          </span>
        )}
        {product.isBestSeller && (
          <span className="px-2.5 py-0.5 rounded bg-purple-600 text-[8px] font-black text-zinc-100 uppercase tracking-widest shadow-md">
            Best Seller
          </span>
        )}
      </div>

      {/* Favorite Button */}
      <button
        onClick={(e) => onFavoriteToggle(product._id, e)}
        className={`absolute top-4 right-4 z-10 p-2.5 rounded-full border transition-all duration-300 hover:scale-110 shadow-md backface-hidden ${
          isLight
            ? 'bg-white border-zinc-200 text-zinc-400 hover:text-primary hover:border-primary/40'
            : 'bg-zinc-950/80 border-zinc-800/80 text-zinc-400 hover:text-primary hover:border-primary/40'
        }`}
      >
        <Heart className={`w-4 h-4 transition-transform duration-300 ${isFav ? 'fill-primary text-primary scale-110' : 'group-hover:scale-105'}`} />
      </button>

      {/* Image Wrapper */}
      <div className="aspect-[4/5] bg-zinc-950 relative overflow-hidden backface-hidden">
        <div className="w-full h-full transform transition-transform duration-[800ms] ease-out group-hover:scale-108">
          <ImageWithFallback
            src={product.images?.[0]}
            alt={product.name}
            fallbackText={product.name}
            category={product.type}
            gender={product.category}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-primary bg-zinc-950/90 border border-primary/25 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-lg">
            <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>360° View Available</span>
          </span>
        </div>
      </div>

      {/* Card Details */}
      <div className="p-5 flex-grow flex flex-col justify-between backface-hidden">
        <div>
          <div className="flex justify-between items-start gap-2 mb-1.5">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{product.brand}</span>
            <span className={`text-[9px] font-semibold uppercase border px-1.5 py-0.5 rounded ${
              isLight
                ? 'border-zinc-200 text-zinc-500 bg-zinc-50'
                : 'border-zinc-850 text-zinc-400 bg-zinc-950/40'
            }`}>{product.fabric}</span>
          </div>
          
          <h4 className={`font-extrabold text-sm tracking-wide transition-colors duration-300 mb-1.5 ${
            isLight
              ? 'text-zinc-800 group-hover:text-primary'
              : 'text-zinc-100 group-hover:text-primary'
          }`}>
            {product.name}
          </h4>
          
          <p className={`text-xs line-clamp-2 leading-relaxed mb-4 ${
            isLight ? 'text-zinc-500' : 'text-zinc-450'
          }`}>
            {product.description}
          </p>
        </div>

        <div className={`flex justify-between items-center pt-3 border-t ${
          isLight ? 'border-zinc-150' : 'border-white/5'
        }`}>
          <div className="flex items-center gap-2">
            <span className={`font-black text-sm ${isLight ? 'text-zinc-850' : 'text-zinc-100'}`}>₹{discountPrice.toFixed(0)}</span>
            {product.discount > 0 && (
              <span className="text-xs line-through text-zinc-500">₹{product.price}</span>
            )}
          </div>
          
          <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase">
            <MapPin className="w-3 h-3 text-primary animate-pulse" />
            <span>Fl {product.floor}, {product.rack.split(' ').slice(-1)[0]}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
