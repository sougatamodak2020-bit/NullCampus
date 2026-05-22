import { motion } from "motion/react";
import { useState } from "react";
import { GraduationCap, Mail, Lock, User, Github, Chrome, Loader2, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: { full_name: fullName }
          }
        });
        if (error) throw error;
      }
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden bg-background">
       {/* Background Effects */}
       <div className="absolute top-0 left-0 w-full h-full">
         <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-burgundy/10 rounded-full blur-[150px] animate-pulse" />
         <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] animate-pulse" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
       </div>

       <motion.div 
         initial={{ opacity: 0, scale: 0.9 }}
         animate={{ opacity: 1, scale: 1 }}
         className="w-full max-w-lg p-6 sm:p-12 bg-charcoal border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.8)] relative z-10 backdrop-blur-md"
       >
          <div className="text-center mb-12">
             <motion.div 
               whileHover={{ rotate: 180 }}
               transition={{ duration: 0.8, ease: "anticipate" }}
               className="inline-flex w-20 h-20 bg-burgundy items-center justify-center border border-gold/30 mb-8 mx-auto relative group"
             >
                <div className="absolute inset-0 bg-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <GraduationCap className="w-10 h-10 text-gold relative z-10" />
             </motion.div>
             <h1 className="text-3xl sm:text-5xl font-serif text-cream mb-4 tracking-tight">
                {isLogin ? "Session" : "Enlistment"} <br />
                <span className="text-gold italic">{isLogin ? "Authorization" : "Protocol"}</span>
             </h1>
             <p className="text-cream/40 text-[10px] uppercase tracking-[0.4em] font-bold">
                {isLogin ? "Legacy Access Required" : "Initiate Academic Inquiry"}
             </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
             {error && (
               <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="p-4 bg-burgundy/20 border border-burgundy/30 text-gold text-xs italic text-center"
               >
                 {error}
               </motion.div>
             )}

             {!isLogin && (
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30 group-focus-within:text-gold transition-colors" />
                  <input 
                     type="text" 
                     placeholder="Scholar Full Name" 
                     required
                     value={fullName}
                     onChange={(e) => setFullName(e.target.value)}
                     className="w-full h-16 bg-black/40 border border-white/5 rounded-none pl-14 pr-6 text-sm focus:outline-none focus:border-gold/50 text-cream transition-all placeholder:text-cream/20"
                  />
                </div>
             )}
             <div className="relative group">
               <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30 group-focus-within:text-gold transition-colors" />
               <input 
                  type="email" 
                  placeholder="Registry Email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-16 bg-black/40 border border-white/5 rounded-none pl-14 pr-6 text-sm focus:outline-none focus:border-gold/50 text-cream transition-all placeholder:text-cream/20"
               />
             </div>
             <div className="relative group">
               <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30 group-focus-within:text-gold transition-colors" />
               <input 
                  type="password" 
                  placeholder="Authority Token (Password)" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-16 bg-black/40 border border-white/5 rounded-none pl-14 pr-6 text-sm focus:outline-none focus:border-gold/50 text-cream transition-all placeholder:text-cream/20"
               />
             </div>

             <Button 
               disabled={isLoading}
               className="w-full h-16 bg-gold text-charcoal hover:bg-gold/90 font-bold tracking-[0.4em] uppercase text-[10px] rounded-none shadow-2xl relative overflow-hidden group"
             >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Sparkles className="w-4 h-4" /> {isLogin ? "Authenticate" : "Apply to Discipline"}</>}
                </span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform" />
             </Button>

             <div className="relative py-6">
                <div className="absolute inset-0 flex items-center">
                   <div className="w-full border-t border-white/5"></div>
                </div>
                <div className="relative flex justify-center text-[9px] uppercase tracking-[0.4em] text-gold/40">
                   <span className="bg-charcoal px-6">Tier IV Verification</span>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-6">
                <button type="button" className="h-14 border border-white/5 flex items-center justify-center gap-3 hover:bg-white/5 transition-all group overflow-hidden relative">
                   <Chrome className="w-4 h-4 text-cream/40 group-hover:text-gold relative z-10" />
                   <span className="text-[10px] font-bold tracking-widest text-cream/60 relative z-10">Google</span>
                   <div className="absolute inset-0 bg-gold/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform" />
                </button>
                <button type="button" className="h-14 border border-white/5 flex items-center justify-center gap-3 hover:bg-white/5 transition-all group overflow-hidden relative">
                   <Github className="w-4 h-4 text-cream/40 group-hover:text-gold relative z-10" />
                   <span className="text-[10px] font-bold tracking-widest text-cream/60 relative z-10">Github</span>
                   <div className="absolute inset-0 bg-gold/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform" />
                </button>
             </div>
          </form>

          <div className="mt-12 text-center">
             <button 
               onClick={() => setIsLogin(!isLogin)}
               className="text-gold/40 text-[10px] font-bold tracking-[0.3em] uppercase hover:text-gold transition-colors block mx-auto mb-2"
             >
                {isLogin ? "Request New Scholarship" : "Return to Authorization"}
             </button>
             <p className="text-[8px] text-cream/20 uppercase tracking-[0.2em]">© 2026 Sovereign Academic Council</p>
          </div>
       </motion.div>
    </div>
  );
}
