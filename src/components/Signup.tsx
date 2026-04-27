import React from 'react';
import { motion } from 'motion/react';
import { Users, Mail, Lock, Eye, RefreshCw } from 'lucide-react';

export const Signup = ({ onSignup, onNavigateToLogin }: { onSignup?: () => void, onNavigateToLogin?: () => void }) => (
  <div className="min-h-screen auth-bg flex flex-col items-center justify-center p-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-[400px] relative z-10"
    >

      <div className="glass-card rounded-2xl p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-display font-black mb-1">Create your account</h1>
          <p className="text-on-surface-variant text-xs">Join Helix to start your career journey.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Full Name</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-on-surface-variant/50" />
              <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl pl-11 pr-5 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="John Doe" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-on-surface-variant/50" />
              <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl pl-11 pr-5 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="name@company.com" type="email" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-on-surface-variant/50" />
              <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl pl-11 pr-11 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="••••••••" type="password" />
              <Eye className="absolute right-4 top-1/2 -translate-y-1/2 size-4 text-on-surface-variant/50 cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ml-1">Confirm Password</label>
            <div className="relative">
              <RefreshCw className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-on-surface-variant/50" />
              <input className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl pl-11 pr-5 py-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Repeat password" type="password" />
            </div>
          </div>

          <div className="flex items-center gap-3 px-1 py-1">
            <input type="checkbox" className="size-4 rounded border-outline-variant/30 bg-surface-container-lowest text-primary focus:ring-primary" id="terms" />
            <label htmlFor="terms" className="text-[11px] text-on-surface-variant">
              I agree to the <span className="text-primary font-bold">Terms</span> and <span className="text-primary font-bold">Privacy Policy</span>.
            </label>
          </div>

          <button onClick={onSignup} className="w-full pulse-gradient text-surface font-black py-3.5 rounded-xl shadow-lg shadow-primary/10 hover:brightness-110 transition-all">
            Sign Up
          </button>
        </div>

      </div>

      <p className="mt-8 text-center text-sm text-on-surface-variant">
        Already have an account? <span onClick={onNavigateToLogin} className="text-primary font-bold hover:underline cursor-pointer">Sign In</span>
      </p>
    </motion.div>
  </div>
);

export default Signup;
