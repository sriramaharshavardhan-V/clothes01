'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useShowroom } from './ShowroomContext';
import { ShoppingBag, Monitor, User, LogOut, Menu, X, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenSelection }: { onOpenSelection?: () => void }) {
  const pathname = usePathname();
  const { kioskMode, toggleKioskMode, selectionList, user, logoutUser } = useShowroom();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalSelectionCount = selectionList.reduce((sum, item) => sum + item.qty, 0);

  const navLinks = [
    { name: 'Showroom', href: '/customer', roles: ['customer', 'salesperson', null] },
    { name: 'Sales Dashboard', href: '/salesperson', roles: ['salesperson'] },
  ];

  // Filter links by user role
  const visibleLinks = navLinks.filter(link => {
    if (!link.roles.includes(null) && !user) return false;
    if (user && !link.roles.includes(user.role)) return false;
    return true;
  });

  const isCustomer = pathname?.startsWith('/customer');

  const navBgClass = isCustomer
    ? scrolled
      ? 'border-zinc-200/80 bg-white/75 shadow-[0_10px_30px_rgba(0,0,0,0.03)] text-zinc-800'
      : 'border-transparent bg-transparent text-zinc-700'
    : scrolled
      ? 'border-white/10 bg-zinc-950/70 shadow-[0_10px_30px_rgba(0,0,0,0.35)] text-zinc-150'
      : 'border-transparent bg-transparent text-zinc-300';

  return (
    <nav className={`sticky top-0 z-40 w-full border-b transition-all duration-500 ${navBgClass} backdrop-blur-md`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                animate={{
                  y: [-1.5, 1.5, -1.5],
                  rotate: [-0.3, 0.3, -0.3]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }}
                className="flex items-center gap-2.5 relative"
              >
                <span className="relative flex items-center overflow-hidden py-1 px-2.5 rounded-lg border border-transparent hover:border-white/5 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 translate-x-[-150%] logo-shine-anim pointer-events-none" />
                  <span className="text-2xl font-black tracking-widest gold-gradient-text uppercase flex gap-0.5">
                    {["A", "U", "R", "A"].map((char, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: index * 0.1,
                          duration: 0.6,
                          ease: [0.16, 1, 0.3, 1]
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                </span>
                
                <span className={`text-[9px] uppercase font-black tracking-widest border px-1.5 py-0.5 rounded breathing-glow-badge ${
                  isCustomer ? 'text-zinc-600 border-zinc-300' : 'text-zinc-350 border-zinc-800'
                }`}>
                  Showroom
                </span>
              </motion.div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">
              {visibleLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-sm font-medium tracking-wide uppercase transition-colors py-2 px-1 ${
                      isActive 
                        ? 'text-primary' 
                        : isCustomer
                          ? 'text-zinc-500 hover:text-zinc-800'
                          : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavLine"
                        className="absolute bottom-0 left-0 right-0 h-[2px] gold-gradient-bg"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Action Icons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Kiosk Mode Toggle */}
            <button
              onClick={toggleKioskMode}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                kioskMode
                  ? 'bg-amber-500/10 border-primary text-primary animate-pulse-glow'
                  : isCustomer
                    ? 'bg-zinc-100 border-zinc-200 text-zinc-550 hover:text-zinc-800 hover:border-zinc-300'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
              title="Toggle Touch Kiosk View"
            >
              <Monitor className="w-4 h-4" />
              <span>{kioskMode ? 'Kiosk Active' : 'Touch Kiosk'}</span>
            </button>

            {/* Selection List Cart Preview */}
            <button
              onClick={onOpenSelection}
              className={`relative p-2.5 rounded-full border transition-all duration-300 group ${
                isCustomer
                  ? 'bg-zinc-150 border-zinc-200 text-zinc-550 hover:text-primary hover:border-primary/30 shadow-sm'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-primary hover:border-primary/30'
              }`}
              title="View Selected Clothes"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {totalSelectionCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-between rounded-full bg-primary text-[10px] font-black text-zinc-950 justify-center">
                  {totalSelectionCount}
                </span>
              )}
            </button>

            {/* User Session Info / Login */}
            {user ? (
              <div className="flex items-center gap-3 border-l border-zinc-800 pl-4">
                <div className="text-right">
                  <p className="text-xs font-semibold text-zinc-300">{user.name}</p>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
                    {user.role === 'salesperson' ? 'Sales Agent' : `Cust ${user.customerNumber || ''}`}
                  </p>
                </div>
                <button
                  onClick={logoutUser}
                  className="p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-950 transition-colors"
                  title="Logout Session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-primary/35 text-xs font-bold tracking-widest text-zinc-300 hover:text-zinc-100 uppercase transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={onOpenSelection}
              className="relative p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalSelectionCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-between rounded-full bg-primary text-[10px] font-black text-zinc-950 justify-center">
                  {totalSelectionCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-900 bg-zinc-950 px-4 py-6 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {visibleLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-semibold tracking-wider uppercase ${
                    pathname === link.href ? 'text-primary' : 'text-zinc-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="h-px bg-zinc-900 w-full" />

            <div className="flex flex-col gap-4">
              {/* Kiosk Toggle Mobile */}
              <button
                onClick={() => {
                  toggleKioskMode();
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border text-xs font-bold tracking-wider uppercase ${
                  kioskMode ? 'bg-amber-950/40 border-primary text-primary' : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>{kioskMode ? 'Kiosk Active' : 'Touch Kiosk'}</span>
              </button>

              {user ? (
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">{user.name}</p>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{user.role}</p>
                  </div>
                  <button
                    onClick={() => {
                      logoutUser();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-zinc-950 text-xs font-black tracking-widest uppercase transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Login Portal</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
