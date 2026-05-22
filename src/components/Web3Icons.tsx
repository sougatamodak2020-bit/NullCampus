import { memo } from "react";
import { motion } from "motion/react";
import { Layers, Shield, Cpu, Network, Database, Code } from "lucide-react";

const HOLOGRAPHIC_ICONS = [
  { Icon: Layers, delay: 0, x: "15%", y: "22%", size: 28, label: "De-Fi Layer" },
  { Icon: Shield, delay: 0.8, x: "78%", y: "18%", size: 32, label: "Crypto Shield" },
  { Icon: Cpu, delay: 1.4, x: "12%", y: "62%", size: 30, label: "Smart Engine" },
  { Icon: Network, delay: 2.2, x: "82%", y: "68%", size: 28, label: "P2P Mesh" },
  { Icon: Database, delay: 3.0, x: "48%", y: "15%", size: 34, label: "Immutable Ledger" },
  { Icon: Code, delay: 1.8, x: "48%", y: "82%", size: 26, label: "Axiom Compiler" },
];

const Web3Icons = memo(function Web3Icons() {
  return (
    <div className="w-full h-full absolute inset-0 opacity-40 pointer-events-none overflow-hidden select-none" id="web3-icons-container">
      {/* Laser network connecting lines in background */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="laser-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#4A1C1C" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Subtle geometric grid connections */}
        <line x1="48%" y1="15%" x2="15%" y2="22%" stroke="url(#laser-grad)" strokeWidth="1" />
        <line x1="48%" y1="15%" x2="78%" y2="18%" stroke="url(#laser-grad)" strokeWidth="1" />
        <line x1="15%" y1="22%" x2="12%" y2="62%" stroke="url(#laser-grad)" strokeWidth="1" />
        <line x1="78%" y1="18%" x2="82%" y2="68%" stroke="url(#laser-grad)" strokeWidth="1" />
        <line x1="12%" y1="62%" x2="48%" y2="82%" stroke="url(#laser-grad)" strokeWidth="1" />
        <line x1="82%" y1="68%" x2="48%" y2="82%" stroke="url(#laser-grad)" strokeWidth="1" />
        <line x1="48%" y1="15%" x2="48%" y2="82%" stroke="url(#laser-grad)" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      {/* Floating Holographic Nodes */}
      <div className="absolute inset-0 w-full h-full">
        {HOLOGRAPHIC_ICONS.map(({ Icon, delay, x, y, size, label }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0.3, 0.75, 0.3],
              scale: [0.95, 1.05, 0.95],
              y: [0, -12, 0],
              rotate: [0, 3, -3, 0]
            }}
            transition={{
              duration: 7 + index,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }}
            style={{
              position: "absolute",
              left: x,
              top: y,
            }}
            className="flex flex-col items-center gap-2 transform -translate-x-1/2 -translate-y-1/2"
          >
            {/* Cyber ring around node */}
            <div className="relative group">
              <div className="absolute inset-0 rounded-xl bg-gold/5 blur-md animate-pulse" />
              <div className="p-3 border border-gold/25 bg-charcoal/40 backdrop-blur-xl rounded-xl shadow-[0_0_25px_rgba(212,175,55,0.05)] flex items-center justify-center relative z-10 transition-all duration-500 hover:border-gold/50">
                <Icon style={{ width: size, height: size }} className="text-gold" />
              </div>
            </div>
            <span className="text-[8px] uppercase font-mono tracking-[0.25em] text-gold/45">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* Ambient mask */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent opacity-80" />
    </div>
  );
});

export default Web3Icons;

