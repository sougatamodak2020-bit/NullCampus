import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, Clock, Globe, Shield, Star, PlayCircle, 
  Users, BookOpen, ArrowLeft, Share2, Heart, Award, 
  Zap, ChevronRight, Sparkles, Loader2 
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";

import { COURSES, ExtendedCourse } from "../data/courses";

export default function CourseDetail() {
  const { slug } = useParams();
  const [insights, setInsights] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const courseData = COURSES.find(c => c.slug === slug) || COURSES[0];

  const generateInsights = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          courseTitle: courseData.title,
          description: courseData.description 
        }),
      });
      const data = await response.json();
      setInsights(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-background min-h-screen text-cream">
      {/* Hero Section */}
      <section className="relative pt-24 md:pt-40 pb-16 md:pb-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src={courseData.image} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-20 filter grayscale scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
          <Link to="/courses" className="inline-flex items-center gap-2 text-gold hover:text-gold/80 transition-colors mb-12 text-[10px] font-bold tracking-[0.3em] uppercase group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" />
            Back to Registry
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end">
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <Badge className="bg-gold/10 text-gold border-gold/20 rounded-none px-4 py-1 text-[10px] uppercase tracking-[0.2em]">{courseData.level}</Badge>
                {courseData.rating && (
                  <div className="flex items-center gap-1 text-gold">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star 
                        key={i} 
                        className={`w-3 h-3 ${i <= Math.round(courseData.rating || 0) ? "fill-gold" : "opacity-20"}`} 
                      />
                    ))}
                    <span className="text-xs ml-2 font-serif italic text-cream/60">{courseData.rating} ({courseData.reviews} Reviews)</span>
                  </div>
                )}
              </div>
              <h1 className="text-3xl sm:text-6xl md:text-8xl font-serif mb-6 md:mb-8 leading-tight tracking-tighter">
                {courseData.title}
              </h1>
              <p className="text-xl text-cream/40 max-w-xl font-light leading-relaxed mb-12">
                {courseData.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-12">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 border border-gold/20">
                    <AvatarFallback className="bg-burgundy text-gold font-serif">{courseData.faculty[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">Faculty Lead</p>
                    <p className="font-serif text-lg">{courseData.faculty}</p>
                    <p className="text-[10px] text-gold italic">{courseData.instructorRole}</p>
                  </div>
                </div>
                <div className="hidden sm:block h-10 w-px bg-white/10" />
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-burgundy/20 border border-burgundy/30 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">Inquiry Status</p>
                    <p className="font-serif text-lg text-gold italic">Active Enrollment</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:pb-12">
               <div className="p-6 md:p-10 bg-charcoal border border-white/5 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl group-hover:bg-gold/10 transition-colors" />
                  <div className="relative z-10">
                    <div className="flex justify-between items-end mb-8">
                      <div>
                        <p className="text-[10px] text-cream/40 uppercase tracking-[0.3em] font-bold mb-2">Tuition Commitment</p>
                        <div className="flex items-center gap-4">
                          <p className="text-5xl font-serif">{courseData.price}</p>
                          {courseData.originalPrice && (
                            <span className="text-xl text-cream/30 line-through font-serif">{courseData.originalPrice}</span>
                          )}
                        </div>
                      </div>
                      {courseData.tag && (
                        <Badge className="bg-gold text-charcoal border-none rounded-none font-bold uppercase text-[9px] tracking-widest px-3 py-1">{courseData.tag}</Badge>
                      )}
                    </div>
                    <Button className="w-full h-16 bg-gold text-charcoal hover:bg-gold/90 text-[11px] font-bold tracking-[0.3em] uppercase rounded-none shadow-xl mb-4 group/btn">
                      Request Enrollment
                    </Button>
                    <p className="text-[10px] text-center text-cream/30 uppercase tracking-widest">Immediate activation upon payment</p>
                  </div>
               </div>
               <div className="flex justify-between px-4">
                  <button className="flex items-center gap-2 text-cream/40 hover:text-gold transition-colors text-[10px] uppercase tracking-widest font-bold">
                    <Share2 className="w-4 h-4" /> Share Course
                  </button>
                  <button className="flex items-center gap-2 text-cream/40 hover:text-gold transition-colors text-[10px] uppercase tracking-widest font-bold">
                    <Heart className="w-4 h-4" /> Wishlist
                  </button>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
        <div className="lg:col-span-2">
          {/* Overview */}
          <div className="mb-24">
            <h2 className="text-[11px] uppercase tracking-[0.4em] font-bold text-gold mb-8 italic">01. Course Overview</h2>
            <div className="prose prose-invert prose-lg max-w-none text-cream/60 font-light leading-relaxed space-y-6">
              <p>
                {courseData.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 bg-charcoal/20 p-8 border border-white/5">
                {courseData.resources?.map((res, i) => (
                  <div key={i} className="flex items-center gap-4 text-cream/80">
                    <CheckCircle2 className="w-5 h-5 text-gold" />
                    <span className="text-sm font-light italic">{res}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights Section */}
          <div className="mb-12 md:mb-24 p-6 md:p-12 border border-gold/20 bg-gold/5 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-6 opacity-20">
                <Sparkles className="w-8 h-8 text-gold" />
             </div>
             <h3 className="text-[11px] uppercase tracking-[0.4em] font-bold text-gold mb-12">Autonomous Scholar Analysis</h3>
             
             <AnimatePresence mode="wait">
               {insights.length === 0 ? (
                 <motion.div
                   key="trigger"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                 >
                   <p className="text-cream/50 text-sm mb-10 leading-relaxed font-light italic">
                     Request a deep-layer computational analysis of this discipline's philosophical implications.
                   </p>
                   <Button 
                    onClick={generateInsights}
                    disabled={isGenerating}
                    className="bg-gold text-charcoal hover:bg-gold/90 rounded-none px-12 h-14 text-[10px] uppercase font-bold tracking-widest shadow-2xl"
                   >
                     {isGenerating ? (
                       <>
                         <Loader2 className="w-4 h-4 mr-3 animate-spin" />
                         Synchronizing...
                       </>
                     ) : "Initiate Deep Dive"}
                   </Button>
                 </motion.div>
               ) : (
                 <motion.div
                   key="insights"
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="space-y-10"
                 >
                   {insights.map((insight, idx) => (
                     <div key={idx} className="flex gap-6 items-start">
                        <span className="text-gold font-serif italic text-3xl mt-[-8px] opacity-30 select-none">0{idx+1}</span>
                        <p className="text-cream text-lg font-light italic leading-relaxed">{insight}</p>
                     </div>
                   ))}
                   <Button 
                    variant="link" 
                    onClick={() => setInsights([])}
                    className="text-gold/40 hover:text-gold p-0 h-auto text-[10px] uppercase tracking-[0.4em] font-bold"
                   >
                     Reset Investigation Registry
                   </Button>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>

          {/* Curriculum */}
          <div className="mb-24">
            <h2 className="text-[11px] uppercase tracking-[0.4em] font-bold text-gold mb-12 italic">02. The Curriculum</h2>
            <div className="space-y-4">
              {courseData.modules?.map((mod, idx) => (
                <div key={idx} className="border border-white/5 bg-charcoal/30 overflow-hidden group">
                   <div className="p-5 md:p-8 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-6">
                        <span className="text-gold font-serif italic text-2xl">0{idx + 1}</span>
                        <div>
                          <h4 className="text-xl font-serif">{mod.title}</h4>
                          <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">{mod.duration}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-cream/20 group-hover:text-gold transition-colors" />
                   </div>
                   <div className="px-8 pb-8 pt-0">
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {mod.lessons.map((lesson, lidx) => (
                           <li key={lidx} className="flex items-center gap-3 text-cream/40 text-sm hover:text-cream/80 transition-colors group/item">
                             <PlayCircle className="w-4 h-4 text-gold/40" />
                             {lesson}
                           </li>
                         ))}
                      </ul>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-12">
          <div className="p-8 border border-white/5 bg-charcoal/20">
            <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-gold mb-8">Discipline Metadata</h3>
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/5 flex items-center justify-center text-gold">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">Duration</p>
                    <p className="text-sm font-serif">{courseData.duration}</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/5 flex items-center justify-center text-gold">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">Enrollment</p>
                    <p className="text-sm font-serif">{courseData.enrollments ? `${courseData.enrollments} Scholars` : "Limited Admission"}</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-white/5 flex items-center justify-center text-gold">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold">Certification</p>
                    <p className="text-sm font-serif">NullCampus Official Seal</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="p-10 bg-burgundy shadow-2xl relative overflow-hidden text-center">
             <Shield className="w-12 h-12 text-gold mx-auto mb-6 opacity-30" />
             <h4 className="text-2xl font-serif mb-4">Elite Accreditation</h4>
             <p className="text-xs text-gold/60 uppercase tracking-widest font-bold leading-relaxed"> This discipline is recognized by the Global Sovereign Institute as a Tier IV Advanced Logic qualification.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
