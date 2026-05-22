import { Link } from "react-router-dom";
import { GraduationCap, Menu, X, Shield, Sparkles, Database, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import SearchOverlay from "./SearchOverlay";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bind global ⌘K or Ctrl+K shortcut key to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/courses", label: "Catalogue" },
    { to: "/community", label: "Community" },
    { to: "/achievements", label: "Achievements" },
    { to: "/dashboard", label: "Control", icon: Shield },
    { to: "/admin", label: "Admin", icon: Database }
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          scrolled ? "bg-background/60 backdrop-blur-2xl border-b border-white/5 py-3" : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 xl:gap-4 group">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="w-10 h-10 xl:w-12 xl:h-12 bg-burgundy border border-gold/30 flex items-center justify-center relative overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gold/10 translate-y-full group-hover:translate-y-0 transition-transform" />
              <GraduationCap className="w-5 h-5 xl:w-6 xl:h-6 text-gold relative z-10" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-base xl:text-xl font-serif tracking-[0.2em] xl:tracking-[0.3em] text-foreground uppercase leading-none mb-1">NullCampus</span>
              <span className="text-[8px] xl:text-[9px] text-gold/60 uppercase tracking-[0.3em] xl:tracking-[0.4em] font-bold leading-none">Tier IV Academy</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-8 text-[8.5px] xl:text-[10px] uppercase tracking-[0.1em] xl:tracking-[0.3em] font-bold">
            {navLinks.map((link, i) => (
              <Link 
                key={i} 
                to={link.to} 
                className="text-foreground/45 hover:text-gold transition-all flex items-center gap-2 group relative py-2"
              >
                {link.icon && <link.icon className="w-3 h-3 opacity-40 group-hover:opacity-100 hidden xl:inline-block" />}
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all group-hover:w-full" />
              </Link>
            ))}
            
            <div className="flex items-center gap-1.5 xl:gap-4 border-l border-foreground/10 pl-2.5 xl:pl-6">
              {/* Sleek Cmd+K Search trigger */}
              <button 
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-1.5 xl:gap-3 text-foreground/45 hover:text-gold py-2 px-1.5 xl:px-3 border border-transparent hover:border-white/5 hover:bg-white/5 transition-all hover:backdrop-blur-md outline-none rounded-none"
                title="Search Archive"
              >
                <Search className="w-3.5 h-3.5 text-gold/80" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden xl:inline-flex h-5 items-center gap-0.5 rounded-none border border-white/10 bg-charcoal px-1.5 font-mono text-[8px] font-medium text-cream/45 shadow-sm">
                  <span className="text-[9px]">⌘</span>K
                </kbd>
              </button>

              <ThemeToggle />
              
              <Link to="/auth">
                <Button className="bg-gold text-charcoal hover:bg-gold/90 h-9 xl:h-11 px-3 xl:px-8 rounded-none text-[8.5px] xl:text-[10px] uppercase font-bold tracking-[0.1em] xl:tracking-[0.2em] shadow-[0_10px_30px_rgba(212,175,55,0.1)] group relative overflow-hidden">
                  <span className="relative z-10 flex items-center gap-1 xl:gap-2">
                    <Sparkles className="w-2.5 h-2.5 xl:w-3 xl:h-3" />
                    <span>Apply</span><span className="hidden xl:inline"> Now</span>
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <button 
              onClick={() => setSearchOpen(true)}
              className="text-foreground/60 hover:text-gold p-1.5 border border-transparent hover:border-white/5 hover:bg-white/5"
              title="Search Archive"
            >
              <Search className="w-5 h-5 text-gold/80" />
            </button>
            <ThemeToggle />
            <button 
              className="text-foreground hover:text-gold transition-colors" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 bg-background/95 backdrop-blur-3xl z-[90] flex flex-col items-center justify-center gap-10 lg:hidden"
            >
              <div className="absolute top-12 right-12">
                 <button onClick={() => setIsOpen(false)} className="text-foreground/45 hover:text-gold">
                    <X className="w-10 h-10" />
                  </button>
              </div>
              {navLinks.map((link, i) => (
                <Link 
                  key={i} 
                  to={link.to} 
                  className="text-4xl font-serif text-foreground hover:text-gold transition-colors tracking-tighter"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-10 flex flex-col gap-4 items-center">
                 <button
                   onClick={() => {
                     setIsOpen(false);
                     setSearchOpen(true);
                   }}
                   className="flex items-center gap-2 border border-white/10 px-8 py-3 hover:border-gold/30 hover:text-gold transition-all text-xs font-bold uppercase tracking-widest text-cream/60"
                 >
                   <Search className="w-4 h-4 text-gold" /> Search Registry
                 </button>
                 <Link to="/auth" onClick={() => setIsOpen(false)}>
                    <Button className="bg-gold text-charcoal rounded-none h-16 px-16 text-xs uppercase font-bold tracking-widest">
                       Apply to Registry
                    </Button>
                 </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Global Search Mechanism Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
