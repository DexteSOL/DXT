/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import Features from './components/Features';
import TechStack from './components/TechStack';
import Architecture from './components/Architecture';
import AIAssistant from './components/AIAssistant';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-main text-text-main font-sans noise-overlay grid-bg selection:bg-gold selection:text-bg-main">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between max-w-[1400px] mx-auto">
        <div className="font-display font-extrabold text-2xl tracking-tighter text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center text-bg-main text-lg">D</div>
          DEXTER
        </div>
        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-widest uppercase text-text-muted">
          <a href="#" className="hover:text-gold transition-colors">Vision</a>
          <a href="#" className="hover:text-gold transition-colors">Tech</a>
          <a href="#" className="hover:text-gold transition-colors">Architecture</a>
          <a href="#" className="hover:text-gold transition-colors">Roadmap</a>
        </div>
        <a href="#" className="bg-white/5 border border-white/10 px-6 py-2.5 rounded-full font-display font-bold text-sm text-white hover:bg-gold hover:text-bg-main transition-all">
          Launch App
        </a>
      </nav>

      <main>
        <Hero />
        
        <div className="w-full h-px divider-gradient" />
        
        <Features />
        
        <div className="w-full h-px divider-gradient" />
        
        <TechStack />
        
        <div className="w-full h-px divider-gradient" />
        
        <Architecture />

        {/* Conversion Section */}
        <section className="relative z-10 px-6 py-32 max-w-[1100px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-bg-card border border-border-accent rounded-[32px] p-12 md:p-20 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(240,180,41,0.05)_0%,transparent_70%)]" />
            
            <h2 className="font-display text-[clamp(32px,6vw,64px)] font-extrabold text-white leading-none mb-6">
              Ready to Build the <span className="text-gold">Future of Trading?</span>
            </h2>
            <p className="max-w-[600px] mx-auto text-text-muted text-lg mb-12">
              DEXTER is more than a platform—it's a new standard for decentralized and centralized finance integration.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#" className="bg-gold text-bg-main font-display font-bold px-10 py-4 rounded-full flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_8px_32px_rgba(240,180,41,0.3)]">
                Get Started Now <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#" className="bg-white/5 border border-white/10 text-white font-display font-bold px-10 py-4 rounded-full hover:bg-white/10 transition-colors">
                View Documentation
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border-accent bg-bg-alt/50 backdrop-blur-md py-12 px-6">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-display font-extrabold text-xl text-white">DEXTER</div>
          <div className="font-mono text-[10px] tracking-widest text-text-muted uppercase">
            © 2025 DEXTER PLATFORM · ALL RIGHTS RESERVED
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-text-muted hover:text-gold transition-colors"><span className="sr-only">Twitter</span>𝕏</a>
            <a href="#" className="text-text-muted hover:text-gold transition-colors"><span className="sr-only">Discord</span>👾</a>
            <a href="#" className="text-text-muted hover:text-gold transition-colors"><span className="sr-only">Telegram</span>✈️</a>
          </div>
        </div>
      </footer>

      <AIAssistant />
    </div>
  );
}

