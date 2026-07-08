'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { ArrowRight, Sparkles, Layers, ShieldCheck, Zap, Compass, ChevronRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import CountUp from '@/components/CountUp';
import ParallaxShape from '@/components/ParallaxShape';
import AnimatedBackground from '@/components/AnimatedBackground';
import FloatingSculptures from '@/components/FloatingSculptures';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });

  // Cream (#F8F5EE) -> Champagne Gold (#F5EAD4) -> Luxury Emerald (#064e3b) -> Royal Blue (#1e3a8a) -> Deep Purple (#3b0764) -> Dark Premium Navy (#0b1329) -> Cream
  const bgColor = useTransform(
    smoothProgress,
    [0, 0.16, 0.32, 0.48, 0.64, 0.8, 1],
    [
      "#f8f5ee", // Cream
      "#f5ead4", // Champagne Gold
      "#064e3b", // Luxury Emerald
      "#1e3a8a", // Royal Blue
      "#3b0764", // Deep Purple
      "#0b1329", // Dark Premium Navy
      "#f8f5ee"  // Cream
    ]
  );

  // Adapting text colors
  const textColor = useTransform(
    smoothProgress,
    [0, 0.16, 0.32, 1],
    [
      "#1c1917", // Dark text on Cream
      "#1c1917", // Dark text on Champagne Gold
      "#f4f4f5", // Light text on dark green/blue/etc
      "#f4f4f5"
    ]
  );

  const mutedTextColor = useTransform(
    smoothProgress,
    [0, 0.16, 0.32, 1],
    [
      "#57534e", // Dark warm gray
      "#57534e", // Dark warm gray
      "#cbd5e1", // Light slate
      "#cbd5e1"
    ]
  );

  const borderVal = useTransform(
    smoothProgress,
    [0, 0.16, 0.32, 1],
    [
      "rgba(212, 175, 55, 0.22)", // Gold tinted border on light
      "rgba(212, 175, 55, 0.22)",
      "rgba(255, 255, 255, 0.08)", // Light border on dark
      "rgba(255, 255, 255, 0.08)"
    ]
  );

  const glassBg = useTransform(
    smoothProgress,
    [0, 0.16, 0.32, 1],
    [
      "rgba(255, 255, 255, 0.65)", // Clean white glass
      "rgba(255, 255, 255, 0.65)",
      "rgba(24, 24, 27, 0.45)", // Charcoal glass
      "rgba(24, 24, 27, 0.45)"
    ]
  );

  const stats = [
    { value: '1,200+', label: 'Luxury Garments' },
    { value: '8+', label: 'Curated Categories' },
    { value: '4', label: 'Flagship Showrooms' },
    { value: '99.8%', label: 'CSAT Rating' }
  ];

  const showcaseImages = [
    { url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=80', tag: 'Linen' },
    { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80', tag: 'Silk' },
    { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&auto=format&fit=crop&q=80', tag: 'Cotton' },
    { url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80', tag: 'Leather' },
    { url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=80', tag: 'Denim' }
  ];

  const features = [
    {
      icon: Compass,
      title: 'Digital Discoverability',
      description: 'Search hundreds of designs instantly. Filter by category, fabric, color, price, and sizes from the comfort of a showroom kiosk.'
    },
    {
      icon: Layers,
      title: 'In-Store Rack Mapping',
      description: 'Find your choices immediately. Every product detail shows its exact floor number, section zone, and rack number in the physical store.'
    },
    {
      icon: Zap,
      title: 'Page Salesperson instantly',
      description: 'Ready to try on a size? Send your digital selection list directly to the salesperson dashboard. They will bring items straight to you.'
    },
    {
      icon: ShieldCheck,
      title: 'Touch & Quality First',
      description: 'Zero online shipping stress. Touch the real fabric, check quality, and verify fits in-person while enjoying digital speed.'
    }
  ];

  const testimonials = [
    {
      quote: "No more wandering through massive clothing racks. I selected 5 shirts on the kiosk, called an assistant, and they brought them to my fitting room in 2 minutes.",
      author: "David Vance",
      role: "Club Member"
    },
    {
      quote: "The combination of touching the silk fabric and instantly seeing all available sizes/colors on the screen is the best shopping experience I've ever had.",
      author: "Helena Rostova",
      role: "Luxury Client"
    }
  ];

  return (
    <motion.div 
      style={{ backgroundColor: bgColor, color: textColor }}
      className="min-h-screen flex flex-col relative overflow-hidden transition-colors duration-200 luxury-grid"
    >
      <AnimatedBackground page="landing" />
      <FloatingSculptures />

      {/* Background blobs with parallax scroll physics */}
      <ParallaxShape yOffset={50} className="absolute top-1/4 left-[10%] w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-blob-spin pointer-events-none" />
      <ParallaxShape yOffset={-60} className="absolute bottom-1/4 right-[10%] w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl animate-blob-spin pointer-events-none" />

      <Navbar />

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center px-4 pt-24 pb-20 text-center max-w-5xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest mb-8 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>The Future of Retail Showrooms</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none mb-6"
        >
          Experience Offline <br />
          <span className="gold-gradient-text">Shopping Digitally</span>
        </motion.h1>

        <motion.p
          style={{ color: mutedTextColor }}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl font-medium mb-12 leading-relaxed"
        >
          Discover luxury fabrics, verify stock levels, and navigate the physical showroom floor effortlessly. Select garments on screen and notify a salesperson to deliver them directly to your fitting room.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
        >
          <Link
            href="/customer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl gold-gradient-bg text-zinc-950 font-black text-sm uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20 group btn-premium"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 font-bold text-sm uppercase tracking-widest text-zinc-350 hover:text-zinc-100 transition-all hover:bg-zinc-800 btn-premium"
          >
            <span>Salesperson Login</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Continuous Marquee Clothing Showcase */}
      <motion.section 
        style={{ borderColor: borderVal }}
        className="py-12 border-y bg-zinc-900/10 backdrop-blur-sm overflow-hidden relative w-full"
      >
        <div className="flex gap-6 animate-[gradient-x_20s_linear_infinite] whitespace-nowrap">
          <div className="flex gap-6 animate-marquee shrink-0">
            {showcaseImages.concat(showcaseImages).map((item, idx) => (
              <div
                key={idx}
                className="relative w-48 sm:w-64 h-72 sm:h-96 rounded-2xl overflow-hidden group border border-white/5 shrink-0 shadow-xl shine-effect"
              >
                <img
                  src={item.url}
                  alt="Showcase garment"
                  className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-2.5 py-1 rounded bg-zinc-900/90 border border-white/10 text-xs font-semibold text-primary uppercase tracking-widest">
                    {item.tag} Collection
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 w-full z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{ backgroundColor: glassBg, borderColor: borderVal }}
              className="p-6 rounded-2xl border text-center transition-all duration-500 shadow-lg group hover:border-primary/20"
            >
              <h3 className="text-3xl sm:text-5xl font-black text-primary mb-2 tracking-tight group-hover:scale-105 transition-transform duration-300">
                <CountUp value={stat.value} />
              </h3>
              <motion.p style={{ color: mutedTextColor }} className="text-xs font-bold uppercase tracking-widest">
                {stat.label}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <motion.section 
        style={{ borderColor: borderVal }}
        className="max-w-7xl mx-auto px-4 py-20 w-full border-t z-10"
      >
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-primary uppercase tracking-widest mb-3"
          >
            Core Features
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
          >
            Digitally Powered Offline Shopping
          </motion.h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ backgroundColor: glassBg, borderColor: borderVal }}
                className="p-6 rounded-2xl border transition-all duration-500 hover:-translate-y-1 shadow-lg group"
              >
                <div className="p-3 w-fit rounded-xl bg-zinc-800/80 border border-zinc-700 text-primary mb-5 group-hover:bg-primary group-hover:text-zinc-950 transition-all duration-300 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors duration-300">{feat.title}</h4>
                <motion.p style={{ color: mutedTextColor }} className="text-sm leading-relaxed font-medium">{feat.description}</motion.p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section 
        style={{ borderColor: borderVal }}
        className="max-w-7xl mx-auto px-4 py-20 w-full border-t z-10"
      >
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              style={{ backgroundColor: glassBg, borderColor: borderVal }}
              className="p-8 rounded-2xl border flex flex-col justify-between transition-colors duration-300 shadow-xl"
            >
              <motion.p style={{ color: textColor }} className="text-lg italic mb-8 font-medium leading-relaxed">
                "{test.quote}"
              </motion.p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 border border-primary/20 flex items-center justify-center text-primary font-black text-xs shadow-md">
                  {test.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold">{test.author}</h4>
                  <motion.p style={{ color: mutedTextColor }} className="text-[10px] uppercase tracking-widest">{test.role}</motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 bg-zinc-950 py-12 text-zinc-650 font-medium text-xs text-center z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} AURA Couture. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Showroom Support</a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
