import { motion } from "motion/react";
import { Users, MessageSquare, Globe, Zap, ArrowRight, Shield } from "lucide-react";
import { Button } from "../components/ui/button";

export default function Community() {
  return (
    <div className="bg-background min-h-screen text-cream pt-24 md:pt-40 pb-20 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <header className="text-center mb-16 md:mb-32">
           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-gold font-bold tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-4 md:mb-6 flex items-center justify-center gap-3"
           >
             <Users className="w-4 h-4" />
             Social Sovereign Network
           </motion.div>
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-3xl sm:text-6xl md:text-8xl font-serif text-cream mb-6 md:mb-8 leading-tight tracking-tighter"
           >
             The Global <span className="text-gold italic">Scholar</span> Community
           </motion.h1>
           <p className="text-sm md:text-xl text-cream/40 max-w-2xl mx-auto font-light leading-relaxed">
             Join a thriving community of elite learners achieving their goals across the digital horizon. 
             Engagement here is a rite of passage.
           </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 mb-16 md:mb-32">
           {[
             { title: "Research Circles", icon: Globe, desc: "Collaborative inquiry into emerging systems and architectures.", count: "128 Circles" },
             { title: "Axiom Discussions", icon: MessageSquare, desc: "Deep-layer philosophical debates on ethics and computation.", count: "1.2k Topics" },
             { title: "Sovereign Meetups", icon: Zap, desc: "Global gatherings in major tech hubs for peer-to-peer sharing.", count: "12 Cities" }
           ].map((item, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 + idx * 0.1 }}
               className="p-6 md:p-10 border border-white/5 bg-charcoal/30 flex flex-col items-center text-center group hover:border-gold/30 transition-all"
             >
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gold/5 flex items-center justify-center border border-gold/20 mb-6 md:mb-8 group-hover:bg-gold transition-all text-gold group-hover:text-black">
                   <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl md:text-2xl font-serif mb-3 md:mb-4">{item.title}</h3>
                <p className="text-cream/40 text-xs md:text-sm font-light leading-relaxed mb-4 md:mb-6">{item.desc}</p>
                <div className="mt-auto text-[10px] uppercase tracking-widest text-gold font-bold">{item.count}</div>
             </motion.div>
           ))}
        </div>

        {/* Global Stats bar */}
        <div className="p-6 md:p-16 border-y border-white/5 bg-charcoal/10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 text-center mb-16 md:mb-32">
           <div>
              <div className="text-4xl font-serif text-gold mb-2">10k+</div>
              <p className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Scholars</p>
           </div>
           <div>
              <div className="text-4xl font-serif text-gold mb-2">45</div>
              <p className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Countries</p>
           </div>
           <div>
              <div className="text-4xl font-serif text-gold mb-2">1.5m</div>
              <p className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Daily Signals</p>
           </div>
           <div>
              <div className="text-4xl font-serif text-gold mb-2">320</div>
              <p className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Mentors</p>
           </div>
        </div>

        <div className="max-w-4xl mx-auto p-6 md:p-12 border border-gold/20 bg-gold/5 text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-20">
              <Shield className="w-12 h-12 text-gold" />
           </div>
           <h2 className="text-2xl md:text-4xl font-serif mb-4 md:mb-6 italic text-gold">Ready to Connect?</h2>
           <p className="text-cream/50 text-xs md:text-base mb-6 md:mb-10 leading-relaxed font-light">Join our encrypted Telegram channel for daily academic insights and real-time community engagement.</p>
           <Button className="w-full sm:w-auto bg-gold text-charcoal hover:bg-gold/90 px-8 md:px-12 h-14 md:h-16 rounded-none text-xs uppercase font-bold tracking-[0.1em] md:tracking-widest flex items-center justify-center gap-4 mx-auto group">
              Access the Protocol
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </Button>
        </div>
      </div>
    </div>
  );
}
