import { motion } from "motion/react";
import { Award, Star, Trophy, Target, Shield, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";

export default function Achievements() {
  return (
    <div className="bg-background min-h-screen text-cream pt-24 md:pt-40 pb-20 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <header className="text-center mb-16 md:mb-32">
           <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-6 flex items-center justify-center gap-3"
          >
            <Trophy className="w-4 h-4" />
            The Hall of Excellence
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif text-cream mb-8 leading-none"
          >
            Academic <span className="text-gold italic">Achievements</span>
          </motion.h1>
          <p className="text-xl text-cream/40 max-w-2xl mx-auto font-light leading-relaxed">
            A testament to the intellectual rigor and dedication of our most distinguished scholars. 
            Excellence is not an act, but a habit.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 md:mb-32">
           {[
             { title: "Tier IV Mastery", icon: Shield, desc: "Successfully completed any discipline catalogued as Tier IV.", color: "text-gold" },
             { title: "Logical Alchemist", icon: Star, desc: "Achieved a 95%+ proficiency score in Computational Theory.", color: "text-burgundy" },
             { title: "System Architect", icon: Target, desc: "Authored an architectural framework recognized by the faculty.", color: "text-cream" },
             { title: "Global Citizen", icon: Award, desc: "Participated in all international colloquiums in a single cycle.", color: "text-gold" }
           ].map((achievement, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: idx * 0.1 }}
               className="p-6 md:p-10 border border-white/5 bg-charcoal/20 text-center relative overflow-hidden group hover:border-gold/30 transition-all"
             >
                <div className={`w-14 h-14 md:w-20 md:h-20 bg-charcoal/50 border border-white/10 flex items-center justify-center mx-auto mb-6 md:mb-8 relative z-10 group-hover:scale-110 transition-transform ${achievement.color}`}>
                   <achievement.icon className="w-6 h-6 md:w-10 md:h-10" />
                </div>
                <h3 className="text-lg md:text-xl font-serif mb-3 md:mb-4 relative z-10">{achievement.title}</h3>
                <p className="text-cream/30 text-xs font-light leading-relaxed relative z-10">{achievement.desc}</p>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rotate-45 translate-x-12 -translate-y-12" />
             </motion.div>
           ))}
        </div>

        {/* Top Scholars / Leaderboard Section */}
        <div className="mb-32">
           <div className="flex items-center gap-4 mb-12">
             <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-cream/60">Top Ranked Scholars</h2>
             <div className="h-px grow bg-white/5" />
           </div>
           
           <div className="space-y-4">
              {[
                { name: "Julian Vance", mastery: "Advanced Logic", points: "20,400", tier: "IV" },
                { name: "Elena Rossi", mastery: "Neural Systems", points: "19,850", tier: "IV" },
                { name: "Marcus Goldman", mastery: "Quant Ethics", points: "18,200", tier: "III" },
                { name: "Sarah Chen", mastery: "Digital Aesthetics", points: "17,600", tier: "III" }
              ].map((scholar, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 md:p-8 border border-white/5 bg-charcoal/30 hover:bg-white/5 transition-colors gap-4">
                  <div className="flex items-center gap-4 md:gap-8">
                    <span className="text-2xl md:text-4xl font-serif text-gold/20 italic">0{idx + 1}</span>
                    <div>
                       <h4 className="text-base md:text-xl font-serif text-cream">{scholar.name}</h4>
                       <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">{scholar.mastery}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 md:gap-12">
                    <div className="text-right hidden sm:block">
                       <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">Protocol Points</p>
                       <p className="text-gold font-serif">{scholar.points}</p>
                    </div>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-burgundy/10 border border-burgundy/30 flex items-center justify-center text-gold font-serif italic text-sm md:text-lg">
                       {scholar.tier}
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="text-center">
           <Button variant="outline" className="border-gold/20 text-gold hover:bg-gold hover:text-charcoal px-12 h-16 rounded-none text-xs uppercase font-bold tracking-widest flex gap-4 mx-auto group">
              View Global Registry
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </Button>
        </div>
      </div>
    </div>
  );
}
