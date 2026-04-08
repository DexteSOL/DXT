import { motion } from 'motion/react';

const tech = [
  { icon: "🤖", name: "Gemini 1.5 Pro", role: "AI Core Engine" },
  { icon: "🔥", name: "Firebase", role: "Auth + Realtime DB" },
  { icon: "☁️", name: "Google Cloud", role: "Backend & Hosting" },
  { icon: "⚛️", name: "React / Next.js", role: "Frontend Framework" },
  { icon: "📡", name: "WebSockets", role: "Live Price Feeds" },
  { icon: "🔗", name: "Web3.js / Ethers", role: "Blockchain Layer" },
  { icon: "💾", name: "PostgreSQL", role: "Core Database" },
  { icon: "📊", name: "TradingView API", role: "Charts & Data" },
  { icon: "💳", name: "Stripe / Nowpayments", role: "Fiat + Crypto Payments" },
  { icon: "🛡️", name: "Google reCAPTCHA", role: "Bot Protection" },
  { icon: "📧", name: "SendGrid / Mailgun", role: "Transactional Email" },
  { icon: "📱", name: "PWA / Capacitor", role: "Mobile App Layer" }
];

export default function TechStack() {
  return (
    <section className="relative z-10 px-6 py-20 max-w-[1100px] mx-auto">
      <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-neon mb-3">
        02 — Technology Stack
      </div>
      <h2 className="font-display text-[clamp(28px,5vw,48px)] font-extrabold leading-[1.1] mb-4 text-white">
        Built With <span className="text-gold">Google AI Studio</span>
      </h2>
      <p className="max-w-[560px] text-text-muted text-[15px] mb-[52px]">
        The entire platform is powered by Google's ecosystem, anchored by Gemini 1.5 Pro for AI features — giving Dexter an unfair advantage.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tech.map((t, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-bg-alt border border-white/5 rounded-xl p-5 flex items-center gap-3.5"
          >
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-xl shrink-0">
              {t.icon}
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white">{t.name}</div>
              <div className="text-[11px] text-text-muted">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
