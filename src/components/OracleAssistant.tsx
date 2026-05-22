import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, Loader2, Minus, Maximize2, Brain, Orbit } from "lucide-react";
import { Button } from "./ui/button";
import Markdown from "react-markdown";

interface Message {
  role: "user" | "oracle";
  content: string;
  timestamp: Date;
}

export default function OracleAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "oracle", 
      content: "Greetings, scholar. I am the Oracle of NullCampus. What intellectual curiosities shall we explore today?",
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/oracle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMessage,
          history: messages 
        }),
      });
      
      const data = await response.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: "oracle", content: data.text, timestamp: new Date() }]);
      } else {
        throw new Error(data.error || "Failed to reach the Oracle");
      }
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: "oracle", 
        content: "The connection to the higher planes is weak. Please try again, seeker.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              className="relative w-16 h-16 bg-charcoal border border-gold/40 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.2)] group overflow-hidden"
              id="oracle-toggle"
            >
              {/* Rotating Outer Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-dashed border-gold/30 rounded-full scale-[0.85]"
              />
              
              {/* Inner Glow */}
              <div className="absolute inset-0 bg-gold/5 blur-xl group-hover:bg-gold/10 transition-colors" />

              {/* Main Icon Core */}
              <div className="relative z-10 flex items-center justify-center">
                <Brain className="w-7 h-7 text-gold group-hover:scale-110 transition-transform duration-500" />
                <motion.div
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 scale-150 blur-md pointer-events-none"
                >
                  <Brain className="w-7 h-7 text-gold" />
                </motion.div>
              </div>

              {/* Orbital Particle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 p-1"
              >
                <div className="w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_10px_#D4AF37]" />
              </motion.div>
            </motion.button>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-charcoal text-[8px] font-bold flex items-center justify-center rounded-full animate-bounce shadow-lg">
              !
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1, 
              filter: "blur(0px)",
              height: isMinimized ? "80px" : "600px"
            }}
            exit={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
            className="fixed bottom-8 right-8 w-[420px] bg-charcoal/95 backdrop-blur-xl border border-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[60] flex flex-col overflow-hidden rounded-lg"
            id="oracle-modal"
          >
            {/* Header */}
            <div className="p-5 bg-burgundy/10 flex items-center justify-between border-b border-white/5 relative group/header">
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover/header:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="relative">
                  <div className="w-10 h-10 bg-burgundy/40 border border-gold/30 flex items-center justify-center rounded-sm">
                    <Brain className="w-5 h-5 text-gold animate-pulse" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-charcoal rounded-full" />
                </div>
                <div>
                  <h3 className="text-gold font-serif text-lg leading-none tracking-tight">The Oracle</h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="flex h-1 w-1 rounded-full bg-gold/40" />
                    <p className="text-[9px] text-gold/60 uppercase tracking-[0.2em] font-mono">Neural Interface Online</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 relative z-10">
                <button 
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 text-cream/20 hover:text-gold transition-colors hover:bg-white/5 rounded-sm"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-cream/20 hover:text-burgundy transition-colors hover:bg-white/5 rounded-sm"
                  id="oracle-close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            {!isMinimized && (
              <>
                <div 
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
                  style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(212,175,55,0.1) transparent' }}
                >
                  {messages.map((msg, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`group relative max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                        <div className={`p-4 rounded-lg border backdrop-blur-md transition-all duration-300 ${
                          msg.role === "user" 
                            ? "bg-gold/10 border-gold/30 text-cream/90 rounded-tr-none hover:bg-gold/15" 
                            : "bg-burgundy/5 border-white/5 text-cream/80 rounded-tl-none hover:bg-burgundy/10"
                        }`}>
                          <div className="text-sm leading-relaxed font-light font-sans selection:bg-gold/30">
                            <Markdown
                              components={{
                                p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>,
                                ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
                                ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
                                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                                strong: ({ children }) => <strong className="font-semibold text-gold">{children}</strong>,
                                code: ({ children }) => <code className="bg-white/10 px-1 py-0.5 rounded font-mono text-xs">{children}</code>
                              }}
                            >
                              {msg.content}
                            </Markdown>
                          </div>
                        </div>
                        <p className={`text-[8px] mt-1.5 opacity-0 group-hover:opacity-40 transition-opacity uppercase tracking-widest font-mono ${
                          msg.role === "user" ? "text-right" : "text-left"
                        }`}>
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isLoading && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="p-4 bg-burgundy/5 border border-white/5 rounded-lg rounded-tl-none flex items-center gap-4">
                        <div className="flex gap-1">
                          <motion.span 
                            animate={{ opacity: [0.3, 1, 0.3] }} 
                            transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
                            className="w-1 h-1 bg-gold rounded-full" 
                          />
                          <motion.span 
                            animate={{ opacity: [0.3, 1, 0.3] }} 
                            transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                            className="w-1 h-1 bg-gold rounded-full" 
                          />
                          <motion.span 
                            animate={{ opacity: [0.3, 1, 0.3] }} 
                            transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                            className="w-1 h-1 bg-gold rounded-full" 
                          />
                        </div>
                        <span className="text-[9px] text-gold/40 uppercase tracking-[0.2em] font-bold">Axiom Extraction...</span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Input Area */}
                <div className="p-6 bg-burgundy/5 border-t border-white/5">
                  <div className="relative group">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Consult the Oracle..."
                      className="w-full bg-charcoal/50 border border-white/10 p-4 pr-14 text-sm text-cream focus:outline-none focus:border-gold/30 transition-all rounded-lg placeholder:text-cream/10 font-serif tracking-wide"
                    />
                    <button
                      onClick={handleSend}
                      disabled={isLoading || !input.trim()}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-gold text-charcoal rounded-md disabled:opacity-20 disabled:grayscale hover:bg-gold/80 transition-all group-hover:shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                      id="oracle-send"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-1.5 opacity-20">
                      <div className="w-1 h-1 bg-gold rounded-full" />
                      <p className="text-[8px] uppercase tracking-widest font-mono">Quantum Cryptography Active</p>
                    </div>
                    <p className="text-[8px] text-cream/10 uppercase tracking-tighter">NullCampus v4.2.0</p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
