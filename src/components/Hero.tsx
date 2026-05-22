import { motion, useScroll, useTransform } from "motion/react";
import { GraduationCap, ArrowRight, Play, Star, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import ThreeScene from "./ThreeScene";
import ErrorBoundary from "./ErrorBoundary";
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [isLarge, setIsLarge] = useState(false);
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const checkSize = () => setIsLarge(window.innerWidth >= 1024);
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex items-center pt-24 overflow-hidden px-4 sm:px-6 md:px-12 bg-background">
      {/* Background Cinematic Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[5%] right-[2%] w-[1000px] h-[1000px] bg-burgundy/10 rounded-full blur-[200px] animate-pulse" />
        <div className="absolute bottom-[-15%] left-[-5%] w-[800px] h-[800px] bg-gold/5 rounded-full blur-[180px]" />
        
        {/* Animated Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: 'linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)', 
            backgroundSize: '80px 80px' 
          }} 
        />

        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] mix-blend-overlay" 
        />
        
        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10 relative">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ opacity }}
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4 md:gap-6 mb-6 md:mb-10">
            <div className="h-[1px] w-12 md:w-20 bg-gold shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.5em] md:tracking-[0.8em] text-gold font-bold">Protocol Alpha-01</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-[48px] sm:text-[80px] md:text-[100px] lg:text-[130px] font-serif leading-[0.9] lg:leading-[0.8] mb-8 md:mb-12 text-cream tracking-tighter"
          >
            Master <br/>
            <span className="italic text-gold block mt-2 md:mt-4 relative">
              Disciplines
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 1.5 }}
                className="absolute -bottom-2 left-0 h-[2px] bg-gold/20"
              />
            </span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-base md:text-xl text-cream/40 leading-relaxed max-w-lg mb-10 md:mb-14 font-light">
            Transcend traditional pedagogy. Engage with an elite curriculum architected for the future of digital sovereignty.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 md:gap-8">
            <Link to="/courses" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-gold text-charcoal hover:bg-gold/90 h-16 md:h-20 px-8 md:px-12 text-[11px] uppercase tracking-[0.3em] font-bold shadow-[0_20px_50px_rgba(212,175,55,0.2)] transition-all rounded-none group relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-3">
                   Start Learning <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Button>
            </Link>
            <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-6 p-4 bg-foreground/5 backdrop-blur-xl border border-foreground/10 shadow-2xl">
              <div className="flex flex-col">
                <span className="text-[9px] text-gold uppercase tracking-[0.3em] font-bold mb-1 italic">Authorized Intake</span>
                <span className="font-serif text-[15px] sm:text-lg text-foreground/80">LXV / Spring 2026</span>
              </div>
              <div className="w-px h-10 bg-foreground/10" />
              <div className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                 <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-12 border-t border-foreground/5 pt-12">
            {[
              { label: "Elite Scholars", value: "10k+", icon: Sparkles },
              { label: "Active Pursuits", value: "150+", icon: Play },
              { label: "Global Status", value: "Tier IV", icon: Star }
            ].map((stat, i) => (
              <div key={i} className="group cursor-default flex flex-col items-start sm:items-stretch">
                <div className="text-3xl font-serif text-foreground mb-1 group-hover:text-gold transition-colors">{stat.value}</div>
                <div className="text-[9px] tracking-[0.2em] uppercase text-foreground/30 font-bold mb-1 flex items-center gap-2">
                   <stat.icon className="w-3 h-3 text-gold/40" />
                   {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 100, rotateY: -20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[700px] hidden lg:block"
        >
          {isLarge ? (
            <div className="w-full h-full relative perspective-1000">
               {/* 3D Scene Wrapper with shadow */}
               <div className="w-full h-full relative z-10">
                 <ErrorBoundary 
                   name="ThreeScene" 
                   fallback={
                     <div className="w-full h-full flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full animate-pulse" />
                        <div className="relative w-full aspect-square border border-gold/10 p-12 bg-charcoal/20 backdrop-blur-3xl flex flex-col items-center justify-center gap-6 overflow-hidden">
                           <GraduationCap className="w-48 h-48 text-gold/30 animate-pulse" />
                           <div className="text-center">
                             <div className="text-gold font-mono uppercase tracking-[0.3em] text-[9px] mb-2">Resilient Display Protocol</div>
                             <div className="text-cream/40 text-[9px] uppercase tracking-widest">3D engine suspended gracefully</div>
                           </div>
                           <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent shadow-[0_0_20px_#D4AF37]" />
                        </div>
                     </div>
                   }
                 >
                   <ThreeScene />
                 </ErrorBoundary>
               </div>
               {/* Aesthetic overlays */}
               <div className="absolute inset-0 border border-gold/10 pointer-events-none scale-105 -rotate-3" />
               <div className="absolute inset-0 border border-burgundy/10 pointer-events-none scale-110 rotate-3" />
            </div>
          ) : (
             <div className="w-full h-full flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full animate-pulse" />
                <div className="relative w-full aspect-square border border-gold/10 p-12 bg-charcoal/20 backdrop-blur-3xl flex items-center justify-center overflow-hidden">
                   <GraduationCap className="w-48 h-48 text-gold/20" />
                   <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent shadow-[0_0_20px_#D4AF37]" />
                </div>
             </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
