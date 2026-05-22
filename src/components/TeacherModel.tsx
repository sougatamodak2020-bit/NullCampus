import { useState, memo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Cpu, ShieldCheck, Activity, Terminal } from "lucide-react";
import Spline from "@splinetool/react-spline";
import ErrorBoundary from "./ErrorBoundary";

const TeacherModel = memo(function TeacherModel() {
  const [loading, setLoading] = useState(true);
  const [neuralLoad, setNeuralLoad] = useState(96.4);
  const [activeAxioms, setActiveAxioms] = useState(1408);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSplineLoad = () => {
    setLoading(false);
  };

  useEffect(() => {
    // Safety fallback: if Spline has a silent parsing error or takes too long, transition out loading overlay in 4.5 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4500);

    // Subtle natural data fluctuations
    const interval = setInterval(() => {
      setNeuralLoad(prev => {
        const delta = (Math.random() - 0.5) * 1.5;
        return parseFloat(Math.min(99.9, Math.max(92.0, prev + delta)).toFixed(1));
      });
      setActiveAxioms(prev => {
        const delta = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        return prev + delta;
      });
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range: -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range: -0.5 to 0.5
    setRotate({ x: y * -15, y: x * 15 }); // subtle 3D rotational tilt
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 }); // reset smoothly
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full min-h-[600px] relative flex items-center justify-center group cursor-pointer perspective-1000 select-none"
      id="teacher-model-wrapper"
    >
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-background/40 backdrop-blur-md"
          >
            <div className="relative mb-6">
              <Brain className="w-12 h-12 text-gold animate-pulse" />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border border-dashed border-gold/30 rounded-full"
              />
            </div>
            <div className="text-gold font-mono uppercase tracking-[0.4em] text-[10px] flex flex-col items-center gap-2">
              <span className="animate-pulse">Initializing Holographic Core</span>
              <div className="w-48 h-[1px] bg-gold/10 relative overflow-hidden">
                <motion.div 
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gold/40"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Futuristic Vector Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.03)_0%,_transparent_65%)] pointer-events-none" />
      <div className="absolute top-[25%] left-[25%] right-[25%] bottom-[25%] bg-gold/5 blur-[120px] rounded-full mix-blend-screen pointer-events-none animate-pulse" />

      {/* Cyber scanning bars */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[length:100%_4px]" />

      {/* Main Hologram or 3D Robot Spline */}
      <ErrorBoundary
        name="TeacherModelSpline"
        fallback={
          <motion.div 
            animate={{ 
              rotateX: rotate.x, 
              rotateY: rotate.y,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-[420px] h-[420px] relative flex items-center justify-center z-10 transform-style-3d"
            id="teacher-mesh-fallback"
          >
            {/* Futuristic Cyber Ring Grid */}
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Glowing Outer Rings */}
              <motion.circle 
                cx="200" cy="200" r="160" 
                stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="30 10 4 10"
                animate={{ rotate: 360 }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 200px" }}
              />
              <motion.circle 
                cx="200" cy="200" r="145" 
                stroke="#4A1C1C" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="50 15 10 15"
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 200px" }}
              />

              {/* Core Energy Orbit tracks */}
              <motion.circle 
                cx="200" cy="200" r="110" 
                stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 6"
                animate={{ rotate: 180 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 200px" }}
              />

              {/* Target Reticle Crosshairs */}
              <line x1="200" y1="20" x2="200" y2="380" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.08" />
              <line x1="20" y1="200" x2="380" y2="200" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.08" />
              <circle cx="200" cy="200" r="185" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.06" />

              {/* Core Geodesic Nodes (SVG Graphic representation of Neural Network) */}
              <g opacity="0.85">
                {/* Brain/Grid structure nodes */}
                <motion.line x1="200" y1="200" x2="160" y2="130" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
                <motion.line x1="200" y1="200" x2="240" y2="130" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
                <motion.line x1="160" y1="130" x2="120" y2="200" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" />
                <motion.line x1="240" y1="130" x2="280" y2="200" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" />
                <motion.line x1="120" y1="200" x2="160" y2="270" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" />
                <motion.line x1="280" y1="200" x2="240" y2="270" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" />
                <motion.line x1="160" y1="270" x2="200" y2="200" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
                <motion.line x1="240" y1="270" x2="200" y2="200" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
                <motion.line x1="160" y1="130" x2="240" y2="130" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.25" />
                <motion.line x1="160" y1="270" x2="240" y2="270" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.25" />

                {/* Glowing Geodesic Vertices */}
                <circle cx="200" cy="200" r="5" fill="#D4AF37" className="animate-ping" style={{ transformOrigin: "200px 200px" }} />
                <circle cx="200" cy="200" r="4" fill="#D4AF37" />
                <circle cx="160" cy="130" r="3" fill="#D4AF37" />
                <circle cx="240" cy="130" r="3" fill="#D4AF37" />
                <circle cx="120" cy="200" r="3" fill="#4A1C1C" stroke="#D4AF37" strokeWidth="1" />
                <circle cx="280" cy="200" r="3" fill="#4A1C1C" stroke="#D4AF37" strokeWidth="1" />
                <circle cx="160" cy="270" r="3" fill="#D4AF37" />
                <circle cx="240" cy="270" r="3" fill="#D4AF37" />
              </g>
            </svg>

            {/* Central Pulsating Hologram Core Orb */}
            <motion.div 
              animate={{ 
                scale: [0.95, 1.05, 0.95],
                boxShadow: [
                  "0 0 40px rgba(212,175,55,0.15)",
                  "0 0 65px rgba(212,175,55,0.35)",
                  "0 0 40px rgba(212,175,55,0.15)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-24 rounded-full border border-gold/30 bg-charcoal/80 flex items-center justify-center relative group-hover:border-gold/50 transition-all duration-500 z-10"
            >
              <Brain className="w-8 h-8 text-gold animate-pulse" />
            </motion.div>

            {/* Dynamic Holographic Axis Ring Orbiting Vertically */}
            <motion.div 
              animate={{ rotate: 360, rotateX: 75 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute w-60 h-60 border border-gold/25 rounded-full pointer-events-none scale-y-[0.25]"
            />
            <motion.div 
              animate={{ rotate: -360, rotateX: -75 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="absolute w-52 h-52 border border-burgundy/40 rounded-full pointer-events-none scale-y-[0.3]"
            />
          </motion.div>
        }
      >
        <motion.div 
          animate={{ 
            rotateX: rotate.x * 0.5, 
            rotateY: rotate.y * 0.5,
          }}
          transition={{ type: "spring", stiffness: 80, damping: 25 }}
          className="w-full h-full max-w-[650px] max-h-[650px] relative flex items-center justify-center z-10"
          id="teacher-spline-wrapper"
        >
          {/* Real Spline 3D Robot scene provided by the user */}
          <Spline 
            scene="https://prod.spline.design/q1EAQGMLBqwE10ug/scene.splinecode" 
            onLoad={handleSplineLoad}
            style={{ width: "100%", height: "100%" }}
          />
        </motion.div>
      </ErrorBoundary>

      {/* Floating Hologram Telemetry Stats Overlay */}
      {!loading && (
        <div className="absolute inset-0 pointer-events-none w-full h-full">
          {/* Top Left Widget */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 0.65, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute top-[18%] left-[8%] flex flex-col gap-1.5 p-3.5 bg-background/5 border border-gold/10 backdrop-blur-xs rounded-sm max-w-[170px]"
          >
            <div className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-gold" />
              <span className="text-[9px] text-gold uppercase tracking-[0.18em] font-mono font-bold">Axiom Intellect</span>
            </div>
            <div className="w-full h-px bg-gold/15" />
            <span className="text-[8px] text-cream/40 uppercase tracking-widest font-mono line-clamp-1">VER: TIER-IV-COGNITION</span>
            <span className="text-[8px] text-cream/40 uppercase tracking-widest font-mono">NODES: 10,240 / LNK</span>
          </motion.div>
          
          {/* Bottom Right Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 0.65, x: 0 }}
            transition={{ delay: 1.3 }}
            className="absolute bottom-[22%] right-[8%] flex flex-col gap-1.5 p-3.5 bg-background/5 border border-gold/10 backdrop-blur-xs rounded-sm max-w-[180px] items-end text-right"
          >
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-gold uppercase tracking-[0.18em] font-mono font-bold">Cognitive Engine</span>
              <Activity className="w-3.5 h-3.5 text-gold animate-pulse" />
            </div>
            <div className="w-full h-px bg-gold/15" />
            <div className="text-[8px] text-cream/40 uppercase tracking-widest font-mono flex items-center gap-1.5 justify-end">
              <span>STATUS:</span>
              <span className="text-green-400 font-bold flex items-center gap-1">NOMINAL <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" /></span>
            </div>
            <span className="text-[8px] text-cream/40 uppercase tracking-widest font-mono">SYNAPSE_RATE: 4.8 THZ</span>
          </motion.div>

          {/* Top Right Floating Label */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 0.4, y: 0 }}
            transition={{ delay: 1.5 }}
            className="absolute top-[20%] right-[12%] flex items-center gap-2 text-gold/60 font-mono text-[7.5px] uppercase tracking-[0.25em]"
          >
            <Terminal className="w-3 h-3 text-gold/40" />
            <span>NEURAL_LOAD: {neuralLoad}%</span>
          </motion.div>

          {/* Bottom Left Floating Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.4, y: 0 }}
            transition={{ delay: 1.6 }}
            className="absolute bottom-[28%] left-[12%] flex items-center gap-2 text-gold/60 font-mono text-[7.5px] uppercase tracking-[0.25em]"
          >
            <ShieldCheck className="w-3 h-3 text-gold/40" />
            <span>ACTIVE_RULES: {activeAxioms}</span>
          </motion.div>
        </div>
      )}

      {/* Decorative Interactive Frame Borders */}
      <div className="absolute inset-4 pointer-events-none border border-gold/5 opacity-60 rounded-md" />
      <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-gold/20 mr-2 mt-2 transition-all duration-500 group-hover:border-gold group-hover:w-12 group-hover:h-12" />
      <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-gold/20 ml-2 mb-2 transition-all duration-500 group-hover:border-gold group-hover:w-12 group-hover:h-12" />
    </div>
  );
});

export default TeacherModel;
