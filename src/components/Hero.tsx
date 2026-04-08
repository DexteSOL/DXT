import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6 py-20 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(240,180,41,0.12)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,255,178,0.08)_0%,transparent_70%)] top-[20%] right-[10%] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 bg-gold/10 border border-border-accent rounded-full px-[18px] py-1.5 font-mono text-[11px] tracking-[0.15em] text-gold uppercase mb-8"
      >
        <span className="text-[8px]">◆</span> Full Platform Blueprint · 2025
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="font-display text-[clamp(52px,10vw,110px)] font-extrabold leading-[0.92] tracking-[-0.03em] hero-gradient-text mb-4"
      >
        DEXTER
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="font-mono text-[clamp(10px,2vw,13px)] tracking-[0.2em] text-neon uppercase mb-7"
      >
        Trading · Crypto · Community · Exchange
      </motion.div>

      <motion.p 
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="max-w-[620px] text-base text-text-muted font-light mb-12"
      >
        A complete, high-converting platform blueprint for Dexter's all-in-one trading website, crypto wallet with full exchange, and integrated social community — built with Google AI Studio & Gemini 1.5 Pro.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="flex gap-10 flex-wrap justify-center"
      >
        <Stat num="5" label="Core Modules" />
        <Stat num="24+" label="Key Pages" />
        <Stat num="3" label="Build Phases" />
        <Stat num="∞" label="Revenue Potential" />
      </motion.div>
    </div>
  );
}

function Stat({ num, label }: { num: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-[32px] font-extrabold text-gold">{num}</div>
      <div className="text-[11px] tracking-[0.1em] uppercase text-text-muted">{label}</div>
    </div>
  );
}
