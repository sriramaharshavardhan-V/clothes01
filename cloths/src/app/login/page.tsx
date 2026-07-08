'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { useToast } from '@/components/Toast';
import { useShowroom } from '@/components/ShowroomContext';
import AnimatedBackground from '@/components/AnimatedBackground';
import { Sparkles, Phone, Mail, Lock, User, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { loginUser } = useShowroom();
  
  const [activeTab, setActiveTab] = useState<'customer' | 'salesperson'>('customer');
  const [loading, setLoading] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  
  // Form fields
  const [phone, setPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [salesEmail, setSalesEmail] = useState('');
  const [salesPassword, setSalesPassword] = useState('');
  
  // Forgot password & Verify states
  const [forgotEmail, setForgotEmail] = useState('');
  const [verifyCode, setVerifyCode] = useState('');

  // Gift Box Animation sequence states
  const [animatingSuccess, setAnimatingSuccess] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<'button' | 'box-rise' | 'box-glow' | 'box-open' | 'burst' | 'done'>('button');

  const startGiftBoxAnimation = (targetRoute: string) => {
    setAnimatingSuccess(true);
    setAnimationPhase('button');
    
    setTimeout(() => {
      setAnimationPhase('box-rise');
    }, 300);

    setTimeout(() => {
      setAnimationPhase('box-glow');
    }, 1000);

    setTimeout(() => {
      setAnimationPhase('box-open');
    }, 1400);

    setTimeout(() => {
      setAnimationPhase('burst');
    }, 1700);

    setTimeout(() => {
      setAnimationPhase('done');
      router.push(targetRoute);
    }, 2500);
  };


  const handleCustomerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      toast('error', 'Authentication Failed', 'Please enter a valid mobile number');
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loginType: 'customer',
          phone,
          name: customerName
        })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        loginUser(data.user);
        toast('success', 'Welcome to AURA', `Logged in as Customer. Customer ID: ${data.user.customerNumber}`);
        setShowVerifyModal(true); // Open mock verification screen first
      } else {
        toast('error', 'Login Failed', data.error || 'Unable to start customer session');
      }
    } catch (err) {
      toast('error', 'Network Error', 'Check your connection and try again');
    } finally {
      setLoading(false);
    }
  };

  const handleSalespersonLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!salesEmail || !salesPassword) {
      toast('error', 'Authentication Failed', 'Email and password are required');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loginType: 'salesperson',
          email: salesEmail,
          password: salesPassword
        })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        loginUser(data.user);
        toast('success', 'Authentication Successful', `Welcome back, agent ${data.user.name}`);
        startGiftBoxAnimation('/salesperson');
      } else {
        toast('error', 'Access Denied', data.error || 'Invalid credentials');
      }
    } catch (err) {
      toast('error', 'Network Error', 'Unable to connect to login server');
    } finally {
      setLoading(false);
    }
  };

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyCode.length < 4) {
      toast('error', 'Invalid Code', 'Please enter a 4-digit code');
      return;
    }
    toast('success', 'Verification Complete', 'Security check passed. Entering digital catalog...');
    setShowVerifyModal(false);
    startGiftBoxAnimation('/customer');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    toast('info', 'Reset link sent', `A security link has been sent to ${forgotEmail}`);
    setShowForgotModal(false);
    setForgotEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <AnimatedBackground page="login" />
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-4 py-12 z-10">
        <div className="w-full max-w-md relative">
          
          {/* Glass Card */}
          <div className="glass-premium rounded-3xl p-8 border border-white/10 relative overflow-hidden">
            <div className="text-center mb-8">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20 px-2 py-0.5 rounded bg-primary/5">
                Secure Access Portal
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight mt-4">Welcome to AURA</h2>
              <p className="text-xs text-zinc-500 mt-1">Unlock the digital clothing experience</p>
            </div>

            {/* Tab switchers */}
            <div className="grid grid-cols-2 p-1 bg-zinc-950 border border-zinc-900 rounded-xl mb-6 relative">
              <button
                onClick={() => setActiveTab('customer')}
                className={`py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'customer'
                    ? 'text-zinc-950 bg-primary font-black shadow-md'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Customer Kiosk
              </button>
              <button
                onClick={() => setActiveTab('salesperson')}
                className={`py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                  activeTab === 'salesperson'
                    ? 'text-zinc-950 bg-primary font-black shadow-md'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Store Agent
              </button>
            </div>

            {/* Forms container */}
            <AnimatePresence mode="wait">
              {activeTab === 'customer' ? (
                <motion.form
                  key="customerForm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleCustomerLogin}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 pl-1">
                      Full Name (Optional)
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-zinc-100 placeholder-zinc-600 focus:border-primary/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 pl-1">
                      Showroom Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="tel"
                        required
                        placeholder="Enter mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-zinc-100 placeholder-zinc-600 focus:border-primary/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 py-3.5 rounded-xl gold-gradient-bg text-zinc-950 font-black text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{loading ? 'Starting...' : 'Enter Showroom'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="salesForm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSalespersonLogin}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 pl-1">
                      Agent Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="email"
                        required
                        placeholder="agent@showroom.com"
                        value={salesEmail}
                        onChange={(e) => setSalesEmail(e.target.value)}
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-zinc-100 placeholder-zinc-600 focus:border-primary/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5 px-1">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                        Agent Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(true)}
                        className="text-[10px] text-primary hover:underline uppercase font-bold tracking-wider"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={salesPassword}
                        onChange={(e) => setSalesPassword(e.target.value)}
                        className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-zinc-100 placeholder-zinc-600 focus:border-primary/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 py-3.5 rounded-xl bg-primary text-zinc-950 font-black text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{loading ? 'Verifying...' : 'Sign In'}</span>
                    <ShieldCheck className="w-4.5 h-4.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
          
          {/* Note underneath */}
          <div className="text-center mt-6">
            <p className="text-[10px] text-zinc-600 leading-relaxed max-w-xs mx-auto">
              Salesperson default login: <span className="text-zinc-500">sales@showroom.com</span> with password <span className="text-zinc-500">sales123</span>
            </p>
          </div>

          {/* Modal 1: Forgot Password */}
          <AnimatePresence>
            {showForgotModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-zinc-950/80 backdrop-blur-sm">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl relative"
                >
                  <h3 className="text-lg font-bold flex items-center gap-2 mb-3">
                    <KeyRound className="w-5 h-5 text-primary" />
                    <span>Reset Agent Password</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
                    Enter your registered email address and we'll send a password recovery code.
                  </p>
                  <form onSubmit={handleForgotSubmit} className="flex flex-col gap-3">
                    <input
                      type="email"
                      required
                      placeholder="agent@showroom.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2.5 px-3 text-sm text-zinc-100 placeholder-zinc-600 focus:border-primary/50 focus:outline-none"
                    />
                    <div className="flex gap-2 justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(false)}
                        className="px-4 py-2 text-xs uppercase font-bold text-zinc-400 hover:text-zinc-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs uppercase font-black bg-primary text-zinc-950 rounded-lg hover:opacity-90"
                      >
                        Send Code
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Modal 2: Customer Mobile OTP Verification */}
          <AnimatePresence>
            {showVerifyModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-zinc-950/80 backdrop-blur-sm">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl relative text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mx-auto mb-4">
                    <ShieldCheck className="w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">Verify Mobile Device</h3>
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                    We sent a 4-digit code to <span className="text-zinc-200 font-bold">{phone}</span> to verify your in-showroom session.
                  </p>
                  <form onSubmit={handleVerificationSubmit} className="flex flex-col gap-4">
                    <div className="flex justify-center gap-3">
                      <input
                        type="text"
                        maxLength={4}
                        required
                        placeholder="1 2 3 4"
                        value={verifyCode}
                        onChange={(e) => setVerifyCode(e.target.value)}
                        className="w-32 bg-zinc-950 border border-zinc-800 rounded-xl py-3 px-3 text-center text-lg font-black tracking-widest text-primary focus:border-primary/50 focus:outline-none"
                      />
                    </div>
                    <div className="text-[10px] text-zinc-500 mt-1">
                      Didn't get the code? <button type="button" onClick={() => toast('info', 'Code resent', 'OTP code sent again')} className="text-primary hover:underline">Resend</button>
                    </div>
                    <div className="flex gap-2 justify-end mt-4">
                      <button
                        type="button"
                        onClick={() => setShowVerifyModal(false)}
                        className="px-4 py-2.5 text-xs uppercase font-bold text-zinc-400 hover:text-zinc-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 text-xs uppercase font-black bg-primary text-zinc-950 rounded-xl hover:opacity-90"
                      >
                        Verify & Enter
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Gift Box Login Sequence Overlay */}
      <AnimatePresence>
        {animatingSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#09090b]/95 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Background Glow Sphere */}
            {animationPhase !== 'button' && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.7, 0.4] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute w-[550px] h-[550px] rounded-full bg-gradient-radial from-amber-500/10 via-amber-500/5 to-transparent blur-3xl"
              />
            )}

            {/* Glowing rays */}
            {(animationPhase === 'box-glow' || animationPhase === 'box-open' || animationPhase === 'burst') && (
              <div className="absolute w-[800px] h-[800px] pointer-events-none opacity-25 mix-blend-screen gold-rays-anim">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <line
                      key={idx}
                      x1="50"
                      y1="50"
                      x2={50 + 42 * Math.cos((idx * 30 * Math.PI) / 180)}
                      y2={50 + 42 * Math.sin((idx * 30 * Math.PI) / 180)}
                      stroke="#d4af37"
                      strokeWidth="0.8"
                    />
                  ))}
                </svg>
              </div>
            )}

            {/* Rising and Opening Gift Box */}
            <motion.div
              className="relative w-48 h-48 flex items-center justify-center"
              animate={
                animationPhase === 'box-rise' || animationPhase === 'box-glow'
                  ? { y: [0, -100, -80], rotate: [0, -2, 2, 0] }
                  : animationPhase === 'box-open' || animationPhase === 'burst'
                  ? { y: -80, scale: [1, 1.06, 1] }
                  : { y: 0 }
              }
              transition={{
                y: { duration: 0.8, ease: "easeOut" },
                rotate: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 0.5, ease: "easeInOut" }
              }}
            >
              {/* Gift Box Container */}
              <div className="w-24 h-24 relative flex flex-col justify-end">
                {/* Lid */}
                <motion.div
                  className="absolute top-0 left-0 w-24 h-6 bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 rounded-md border border-amber-400/40 z-20 shadow-md"
                  animate={
                    animationPhase === 'box-open' || animationPhase === 'burst'
                      ? { y: -38, rotate: -15, opacity: [1, 0.8, 0] }
                      : { y: 0 }
                  }
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {/* Ribbon Bow */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-4 border-2 border-primary bg-primary/20 rounded-full shadow-sm" />
                </motion.div>

                {/* Box Base */}
                <div className="w-24 h-18 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-900 rounded-b-md border border-amber-500/20 relative z-10 shadow-xl overflow-hidden">
                  {/* Vertical Ribbon */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-primary border-x border-primary shadow-sm" />
                  {/* Golden Interior Light */}
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-amber-450/25 to-white/40 mix-blend-overlay animate-pulse" />
                </div>
              </div>
            </motion.div>

            {/* Burst of sparkles / monogram success */}
            {animationPhase === 'burst' && (
              <div className="absolute inset-0 pointer-events-none">
                {/* Particles */}
                {Array.from({ length: 45 }).map((_, i) => {
                  const angle = Math.random() * Math.PI * 2;
                  const distance = 90 + Math.random() * 210;
                  return (
                    <motion.div
                      key={i}
                      initial={{ x: 0, y: -80, scale: 0, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * distance,
                        y: -80 + Math.sin(angle) * distance,
                        scale: [0, 1.3, 0],
                        opacity: [1, 0.8, 0]
                      }}
                      transition={{ duration: 1.3, ease: "easeOut" }}
                      className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.75)]"
                    />
                  );
                })}

                {/* Success Reveal Text */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <span className="text-3xl font-black tracking-widest gold-gradient-text uppercase mb-2">
                    AURA
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">
                    Entering Digital Showroom
                  </span>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
