import { motion } from 'motion/react';
import { TrendingUp, ShieldCheck, RefreshCw, MessageSquare, Bot, Trophy } from 'lucide-react';

const features = [
  {
    icon: <TrendingUp className="w-8 h-8 text-gold" />,
    title: "Trading Dashboard",
    text: "Real-time charts, forex & crypto pairs, order book, buy/sell execution, portfolio tracker, and AI-powered trade signals powered by Gemini Pro."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-gold" />,
    title: "Crypto Wallet",
    text: "Non-custodial + custodial wallet options, multi-chain support (BTC, ETH, BNB, SOL), QR send/receive, transaction history, and real-time balance."
  },
  {
    icon: <RefreshCw className="w-8 h-8 text-gold" />,
    title: "Built-in Exchange",
    text: "Swap any token to any token, spot trading, limit & market orders, liquidity pool integration, low fees — all native to the platform."
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-gold" />,
    title: "Community Chat",
    text: "Real-time user-to-user messaging, public trading rooms, private DMs, signal sharing, and live reaction feeds during market events."
  },
  {
    icon: <Bot className="w-8 h-8 text-gold" />,
    title: "AI Trade Assistant",
    text: "Gemini 1.5 Pro embedded directly — users can ask market questions, get chart analysis, receive risk assessments, and auto-generate trade plans."
  },
  {
    icon: <Trophy className="w-8 h-8 text-gold" />,
    title: "Leaderboards & Signals",
    text: "Top traders ranked by ROI, public trade signal sharing, copy-trade functionality, and a verified trader badge system to build trust."
  }
];

export default function Features() {
  return (
    <section className="relative z-10 px-6 py-20 max-w-[1100px] mx-auto">
      <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-neon mb-3">
        01 — Platform Vision
      </div>
      <h2 className="font-display text-[clamp(28px,5vw,48px)] font-extrabold leading-[1.1] mb-4 text-white">
        What DEXTER <span className="text-gold">Actually Is</span>
      </h2>
      <p className="max-w-[560px] text-text-muted text-[15px] mb-[52px]">
        Not just a trading site. A full financial ecosystem where users trade, hold crypto, swap tokens, and talk to each other — all under one roof.
      </p>

      <div className="highlight-bar-gradient border border-border-accent rounded-2xl p-8 md:px-9 mb-[52px] flex flex-wrap gap-8 items-center justify-between">
        <div>
          <div className="font-display text-xl font-bold text-white">🎯 The Core Promise to Users</div>
          <div className="text-[13px] text-text-muted mt-1">Trade smarter. Hold safely. Connect deeply. Everything in one platform.</div>
        </div>
        <div className="font-mono text-[11px] px-5 py-2 rounded-full bg-gold text-[#050709] font-bold whitespace-nowrap">
          DEXTER PLATFORM
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-card border border-border-accent rounded-2xl p-7 relative overflow-hidden group hover:-translate-y-1 transition-all duration-200 hover:shadow-[0_16px_48px_rgba(240,180,41,0.1)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold to-transparent opacity-50" />
            <div className="mb-4">{f.icon}</div>
            <h3 className="font-display text-[17px] font-bold text-white mb-2">{f.title}</h3>
            <p className="text-text-muted text-[13px] leading-[1.6]">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
