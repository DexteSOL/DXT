import { motion } from 'motion/react';

const modules = [
  {
    title: "🌐 Public Pages",
    badge: "Core",
    badgeType: "core",
    pages: ["Landing / Hero Page", "About DEXTER", "Features Overview", "Pricing & Plans", "Blog / Market News", "Contact / Support"]
  },
  {
    title: "🔐 Auth Flow",
    badge: "Auth",
    badgeType: "auth",
    pages: ["Login / Sign In", "Register / Sign Up", "Forgot Password", "Email Verification", "2FA Setup", "KYC Onboarding"]
  },
  {
    title: "📊 Dashboard",
    badge: "Feature",
    badgeType: "feature",
    pages: ["Portfolio Overview", "Live Trading Terminal", "Asset Management", "Transaction History", "Performance Analytics", "Risk Management"]
  },
  {
    title: "💬 Community",
    badge: "Feature",
    badgeType: "feature",
    pages: ["Global Chat Rooms", "Private Messaging", "Signal Feed", "Leaderboards", "User Profiles", "Trading Groups"]
  }
];

export default function Architecture() {
  return (
    <section className="relative z-10 px-6 py-20 max-w-[1100px] mx-auto">
      <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-neon mb-3">
        03 — Site Architecture
      </div>
      <h2 className="font-display text-[clamp(28px,5vw,48px)] font-extrabold leading-[1.1] mb-4 text-white">
        Every Page <span className="text-gold">Mapped Out</span>
      </h2>
      <p className="max-w-[560px] text-text-muted text-[15px] mb-[52px]">
        24+ pages across 5 core modules. Every screen has a purpose and a conversion goal.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {modules.map((m, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-xl overflow-hidden border border-white/5"
          >
            <div className="px-[18px] py-3.5 flex items-center justify-between bg-bg-alt">
              <div className="font-display font-bold text-[13px] text-white">{m.title}</div>
              <div className={`text-[9px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full font-mono ${
                m.badgeType === 'core' ? 'bg-gold/15 text-gold' :
                m.badgeType === 'auth' ? 'bg-red/10 text-red' :
                'bg-neon/10 text-neon'
              }`}>
                {m.badge}
              </div>
            </div>
            <ul className="px-[18px] pt-3 pb-[18px] bg-bg-card space-y-1">
              {m.pages.map((p, pi) => (
                <li key={pi} className="text-xs text-text-muted py-1 border-b border-white/5 last:border-0">
                  <span className="text-gold mr-1">→</span> {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
