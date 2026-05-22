import { Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-foreground/5 pt-24 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-4 gap-20 mb-20">
        <div className="lg:col-span-2">
           <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 border-2 border-gold flex items-center justify-center font-serif text-gold font-bold">N</div>
              <span className="text-2xl font-serif tracking-widest text-foreground uppercase">NullCampus</span>
           </div>
           <p className="text-xl text-foreground/40 font-light leading-relaxed max-w-md">
             Empowering learners worldwide with AI-powered education and interactive 3D experiences. Master skills in immersive environments.
           </p>
           <div className="flex gap-6 mt-10">
              <Link to="#" className="w-10 h-10 border border-foreground/10 flex items-center justify-center text-foreground/40 hover:text-gold hover:border-gold transition-all"><Twitter className="w-4 h-4" /></Link>
              <Link to="#" className="w-10 h-10 border border-foreground/10 flex items-center justify-center text-foreground/40 hover:text-gold hover:border-gold transition-all"><Instagram className="w-4 h-4" /></Link>
              <Link to="#" className="w-10 h-10 border border-foreground/10 flex items-center justify-center text-foreground/40 hover:text-gold hover:border-gold transition-all"><Linkedin className="w-4 h-4" /></Link>
           </div>
        </div>
        
        <div>
           <h4 className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-8">Quick Links</h4>
           <ul className="space-y-4">
              <li><Link to="/courses" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Courses</Link></li>
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Community</Link></li>
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Achievements</Link></li>
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">About</Link></li>
           </ul>
        </div>

        <div>
           <h4 className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-8">Resources</h4>
           <ul className="space-y-4">
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Documentation</Link></li>
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Blog</Link></li>
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Support</Link></li>
              <li><Link to="#" className="text-foreground/40 hover:text-gold transition-colors text-sm font-light uppercase tracking-widest">Contact</Link></li>
           </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-12 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-8">
         <p className="text-[10px] text-foreground/20 uppercase tracking-[0.3em]">
           © 2026 NullCampus. Built with <span className="text-gold">Next.js + Tailwind</span>
         </p>
         <div className="flex gap-8">
            <Link to="#" className="text-[10px] text-foreground/20 uppercase tracking-[0.3em] hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-[10px] text-foreground/20 uppercase tracking-[0.3em] hover:text-gold transition-colors">Terms of Service</Link>
         </div>
      </div>
    </footer>
  );
}


