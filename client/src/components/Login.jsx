import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ShieldAlert, Sparkles, Lock, KeyRound, Mail, Heart, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState(0);
  const [showHint, setShowHint] = useState(false);

  // Handle Lockout countdown timer
  useEffect(() => {
    let timer;
    if (lockoutTime > 0) {
      timer = setInterval(() => {
        setLockoutTime((prev) => prev - 1);
      }, 1000);
    } else if (lockoutTime === 0 && failedAttempts >= 5) {
      setFailedAttempts(0);
      setErrorMsg('');
    }
    return () => clearInterval(timer);
  }, [lockoutTime, failedAttempts]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (lockoutTime > 0) return;

    setErrorMsg('');

    const formattedEmail = email.trim().toLowerCase();
    const formattedPassword = password.trim();

    // STRICT PREDEFINED CREDENTIAL AUTHENTICATION
    if (formattedEmail === 'ayshu@gmail.com' && formattedPassword === 'bububaba') {
      setIsUnlocking(true);
      setFailedAttempts(0);

      confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#ff3366', '#ffd700', '#e5a93b', '#ffffff', '#ec4899'],
      });

      setTimeout(() => {
        onLoginSuccess();
      }, 1000);
    } else {
      const newFailCount = failedAttempts + 1;
      setFailedAttempts(newFailCount);
      setIsShaking(true);

      if (newFailCount >= 5) {
        setLockoutTime(30);
        setErrorMsg('Too many failed attempts! Portal locked for 30 seconds for security.');
      } else {
        setErrorMsg(`Access Denied! Invalid credentials. (${5 - newFailCount} attempts remaining).`);
      }

      setTimeout(() => {
        setIsShaking(false);
      }, 650);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0c0314] selection:bg-pink-600 selection:text-white select-none overflow-hidden">
      {/* Dynamic Background Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Floating Sparkles & Heart Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: `${(i * 8.5) % 100}vw`,
              y: '105vh',
              opacity: 0.2,
              scale: 0.5 + (i % 3) * 0.3,
            }}
            animate={{
              y: '-10vh',
              opacity: [0.2, 0.7, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10 + (i % 5) * 2,
              repeat: Infinity,
              delay: i * 0.7,
              ease: 'linear',
            }}
            className="absolute text-pink-500/40"
          >
            {i % 2 === 0 ? <Heart size={16 + (i % 3) * 6} fill="currentColor" /> : <Sparkles size={14 + (i % 3) * 4} />}
          </motion.div>
        ))}
      </div>

      {/* Main Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={
          isShaking
            ? { x: [-14, 14, -10, 10, -5, 5, 0], opacity: 1, scale: 1, y: 0 }
            : isUnlocking
            ? { scale: 1.06, opacity: 0, transition: { duration: 0.8 } }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md rounded-3xl p-7 md:p-9 relative z-10 backdrop-blur-xl bg-white/[0.06] border border-amber-400/40 shadow-[0_0_50px_rgba(255,51,102,0.25)] overflow-hidden"
      >
        {/* Top Shimmering Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-amber-400 to-pink-500 animate-pulse" />

        {/* Celebration Badge */}
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider text-amber-300 uppercase bg-amber-500/10 border border-amber-400/30 backdrop-blur-md shadow-inner">
            <Sparkles size={12} className="text-amber-400" /> 18th Golden Birthday Edition <Sparkles size={12} className="text-amber-400" />
          </span>
        </div>

        {/* Header Icon & Title */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-600/30 to-amber-500/20 border border-pink-400/40 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(255,51,102,0.4)] transform hover:rotate-6 transition-transform">
            <Lock className="text-pink-300" size={30} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Private Portal Access
          </h2>
          <p className="text-xs text-pink-200/70 font-light tracking-wide">
            Enter your secret credentials to unlock your birthday surprise 💕
          </p>
        </div>

        {/* Error Alert Box */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="p-3.5 mb-5 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2.5 shadow-lg"
            >
              <ShieldAlert size={18} className="text-red-400 flex-shrink-0" />
              <span className="leading-snug">{errorMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Credentials Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-pink-200/90 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <span>Authorized Email</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pink-400/60 pointer-events-none" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ayshu@gmail.com"
                required
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                disabled={lockoutTime > 0 || isUnlocking}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-pink-500/30 text-white placeholder-pink-300/30 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all shadow-inner"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-pink-200/90 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <span>Security Password</span>
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-pink-400/60 pointer-events-none" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter secret password"
                required
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                disabled={lockoutTime > 0 || isUnlocking}
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-black/60 border border-pink-500/30 text-white placeholder-pink-300/30 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 transition-all shadow-inner"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-pink-400/70 hover:text-pink-200 focus:outline-none transition-colors p-1"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Quick Hint Accordion (Hidden on mobile view) */}
          <div className="pt-1 text-right hidden sm:block">
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="text-[11px] text-amber-300/80 hover:text-amber-200 inline-flex items-center gap-1 ml-auto transition-colors"
            >
              <HelpCircle size={12} />
              <span>{showHint ? 'Hide Hint' : 'Forgot password hint?'}</span>
            </button>
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 text-left p-2.5 rounded-lg bg-pink-950/40 border border-pink-500/30 text-[11px] text-pink-200/90 leading-relaxed"
                >
                  💡 <b>Email:</b> <code className="text-amber-300 bg-black/40 px-1 py-0.5 rounded">ayshu@gmail.com</code><br/>
                  🗝️ <b>Password:</b> <code className="text-amber-300 bg-black/40 px-1 py-0.5 rounded">bububaba</code>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={lockoutTime > 0 || isUnlocking}
            className="w-full py-3.5 mt-3 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-amber-500 hover:from-pink-500 hover:via-purple-500 hover:to-amber-400 text-white font-bold text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(255,51,102,0.4)] border border-amber-300/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isUnlocking ? (
              <>
                <Sparkles size={18} className="animate-spin text-amber-300" />
                <span>Authenticating Portal...</span>
              </>
            ) : lockoutTime > 0 ? (
              <span>Locked ({lockoutTime}s)</span>
            ) : (
              <>
                <KeyRound size={18} className="group-hover:rotate-12 transition-transform" />
                <span>Unlock Birthday Portal</span>
              </>
            )}
          </button>
        </form>

        {/* Security Footer Notice */}
        <div className="mt-6 text-center text-[11px] text-pink-300/50 uppercase tracking-widest font-light flex items-center justify-center gap-1.5">
          <Heart size={12} className="text-pink-400 fill-pink-400" /> Authorized Couple Portal Only
        </div>
      </motion.div>
    </div>
  );
}
