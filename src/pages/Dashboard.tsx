import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, Book, Award, Settings, 
  ChevronRight, Play, ExternalLink,
  ShieldCheck, Zap, LogOut, Sparkles,
  Loader2, CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { COURSES } from "../data/courses";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoadingRecs, setIsLoadingRecs] = useState(false);
  const [interests] = useState(["Full-Stack Development", "AI Ethics", "Neural Architectures"]);

  // Mock data for UI
  const enrolledCourses = [
    { title: "Architectures of Pure Logic", progress: 45, nextLesson: "Higher-Order Quantifiers" },
    { title: "Neural Systems & Ethics", progress: 12, nextLesson: "Cognitive Resonance" }
  ];

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    setIsLoadingRecs(true);
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enrolled: enrolledCourses.map(c => c.title),
          interests: interests,
          allCourses: COURSES
        })
      });
      const data = await response.json();
      
      // Ensure data is an array before mapping
      if (Array.isArray(data)) {
        const recommendedCourses = data.map((rec: any) => {
          const course = COURSES.find(c => c.id === rec.id);
          if (!course) return null;
          return {
            ...course,
            reason: rec.reason
          };
        }).filter(Boolean);
        setRecommendations(recommendedCourses);
      } else {
        console.warn("Recommendations response was not an array:", data);
        setRecommendations([]);
      }
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
    } finally {
      setIsLoadingRecs(false);
    }
  };

  return (
    <div className="bg-background min-h-screen text-cream pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 mb-10 md:mb-16">
          <div>
            <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4">
              <Badge className="bg-gold/10 text-gold border-gold/20 rounded-none px-3 md:px-4 py-0.5 md:py-1 text-[9px] md:text-[10px] uppercase tracking-[0.15em] md:tracking-[0.2em]">Tier IV Scholar</Badge>
              <div className="hidden sm:block h-px w-8 bg-gold/50" />
              <span className="text-gold font-bold tracking-[0.2em] md:tracking-[0.4em] text-[9px] md:text-[10px]">Registry: 00412</span>
            </div>
            <h1 className="text-3xl md:text-6xl font-serif">Welcome, <span className="text-gold italic">Julian</span>.</h1>
          </div>
          <div className="flex items-center gap-4 md:gap-6 self-stretch md:self-auto justify-between border-t border-white/5 pt-4 md:border-none md:pt-0">
            <div className="text-left md:text-right">
              <p className="text-[9px] md:text-[10px] text-cream/40 uppercase tracking-widest font-bold">Protocol Points</p>
              <p className="text-2xl md:text-3xl font-serif text-gold">2,450</p>
            </div>
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gold/10 border border-gold/20 flex items-center justify-center font-serif text-lg md:text-2xl text-gold italic">
              JV
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Mobile responsive Horizontal navigation toolbar, desktop vertical left aside */}
          <aside className="lg:col-span-1">
            <div className="flex flex-row overflow-x-auto lg:flex-col gap-2 pb-4 lg:pb-0 scrollbar-none border-b border-white/5 lg:border-none -mx-4 px-4 lg:mx-0 lg:px-0">
              {[
                { id: "overview", label: "Overview", icon: User },
                { id: "courses", label: "My Disciplines", icon: Book },
                { id: "achievements", label: "Hall of Excellence", icon: Award },
                { id: "settings", label: "Access Settings", icon: Settings },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 lg:gap-4 p-3.5 lg:p-5 text-[9px] lg:text-sm uppercase tracking-widest font-bold border transition-all shrink-0 ${
                    activeTab === item.id 
                      ? "bg-gold text-charcoal border-gold" 
                      : "bg-charcoal/20 border-white/5 text-cream/40 hover:border-gold/30 hover:text-gold"
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <div className="hidden lg:block pt-8 text-center">
               <button className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold text-burgundy hover:text-gold transition-colors mx-auto group">
                 <LogOut className="w-3 h-3 transition-transform group-hover:-translate-x-1" />
                 Terminate Session
               </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {activeTab === "overview" && (
              <div className="space-y-12">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: "Active Pursuits", value: "02", sub: "Disciplines" },
                    { label: "Mastery Level", value: "Tier IV", sub: "Advanced" },
                    { label: "Cycle Progress", value: "68%", sub: "Current Semester" }
                  ].map((stat, i) => (
                    <div key={i} className="p-8 border border-white/5 bg-charcoal/30 flex flex-col items-center text-center">
                      <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold mb-4">{stat.label}</p>
                      <p className="text-4xl font-serif text-gold mb-1">{stat.value}</p>
                      <p className="text-[10px] text-gold/60 uppercase tracking-[0.2em]">{stat.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Enrolled Courses */}
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-serif italic text-gold">Current Enlistments</h2>
                    <Link to="/courses" className="text-[10px] uppercase tracking-widest text-cream/40 hover:text-gold flex items-center gap-2 transition-colors">
                      View Catalogue <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="space-y-6">
                    {enrolledCourses.map((course, i) => (
                      <div key={i} className="p-8 border border-white/5 bg-charcoal/30 group hover:border-gold/20 transition-all flex flex-col md:flex-row justify-between items-center gap-8">
                        <div>
                          <h3 className="text-xl font-serif mb-2">{course.title}</h3>
                          <p className="text-xs text-cream/40 italic font-serif">Next: {course.nextLesson}</p>
                        </div>
                        <div className="flex items-center gap-10 w-full md:w-auto">
                          <div className="grow md:w-48">
                            <div className="flex justify-between text-[9px] uppercase tracking-widest font-bold text-cream/40 mb-2">
                              <span>Mastery</span>
                              <span className="text-gold">{course.progress}%</span>
                            </div>
                            <div className="h-1 bg-white/5 relative">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${course.progress}%` }}
                                className="absolute top-0 left-0 h-full bg-gold" 
                              />
                            </div>
                          </div>
                          <Button className="bg-gold text-charcoal hover:bg-gold/90 h-12 px-6 rounded-none text-[10px] uppercase font-bold tracking-widest flex gap-3">
                            Resume <Play className="w-3 h-3 fill-charcoal" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Section */}
                <div className="pt-8">
                  <div className="flex items-center gap-3 mb-8">
                    <Sparkles className="w-5 h-5 text-gold" />
                    <h2 className="text-2xl font-serif italic text-gold">Curated for Your Path</h2>
                  </div>
                  
                  {isLoadingRecs ? (
                    <div className="h-64 border border-dashed border-white/5 bg-charcoal/20 flex flex-col items-center justify-center gap-4">
                      <Loader2 className="w-8 h-8 text-gold animate-spin" />
                      <p className="text-[10px] uppercase tracking-[0.3em] text-cream/40 font-bold">Synthesizing Potential Futures...</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {recommendations.map((rec, i) => (
                        <Link 
                          key={i} 
                          to={`/courses/${rec.slug}`}
                          className="group border border-white/5 bg-charcoal/30 flex overflow-hidden hover:border-gold/30 transition-all duration-500"
                        >
                          <div className="w-32 md:w-48 relative overflow-hidden shrink-0">
                            <img src={rec.image} alt={rec.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute inset-0 bg-charcoal/40" />
                          </div>
                          <div className="p-8 flex flex-col justify-between overflow-hidden">
                            <div>
                              <div className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold mb-2">{rec.category}</div>
                              <h3 className="text-lg font-serif leading-tight mb-4 group-hover:text-gold transition-colors truncate">{rec.title}</h3>
                              <p className="text-[10px] text-cream/40 italic font-light leading-relaxed line-clamp-3">
                                "{rec.reason}"
                              </p>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-cream/20 group-hover:text-gold transition-colors mt-4">
                              Explore Inquiry <ChevronRight className="w-3 h-3" />
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Academic Integrity Box */}
                <div className="p-10 bg-burgundy/10 border-l-2 border-burgundy relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10">
                     <ShieldCheck className="w-16 h-16 text-gold" />
                   </div>
                   <h3 className="text-xl font-serif mb-4 flex items-center gap-3">
                     <Zap className="w-5 h-5 text-gold" />
                     Sovereign Alert
                   </h3>
                   <p className="text-cream/60 text-sm leading-relaxed max-w-2xl">
                     Final assessment for 'Architectures of Pure Logic' is scheduled for next cycle. 
                     Ensure your scholarship thesis is archived by the Faculty Lead before the protocol freeze.
                   </p>
                </div>
              </div>
            )}

            {activeTab === "courses" && (
              <div className="text-center py-20 border border-dashed border-white/10 opacity-40">
                <p className="font-serif italic">The curriculum archive is expanding...</p>
              </div>
            )}
            {activeTab === "settings" && (
              <div className="space-y-12">
                <header className="border-b border-white/5 pb-8">
                  <h2 className="text-3xl font-serif">Access <span className="text-gold italic">Settings</span></h2>
                  <p className="text-sm text-cream/40 mt-2">Adjust your academic parameters and protocol preferences.</p>
                </header>

                <div className="space-y-10">
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <Sparkles className="w-4 h-4 text-gold" />
                      <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-cream/60">Intellectual Interests</h3>
                    </div>
                    <div className="bg-charcoal/20 border border-white/5 p-8">
                       <p className="text-sm text-cream/40 mb-6">Select your areas of inquiry to optimize your personalized curriculum recommendations.</p>
                       <div className="flex flex-wrap gap-3">
                          {["Modern Web", "AI Ethics", "Data Visualization", "Neural Networks", "Product Design", "Distributed Systems"].map(interest => (
                            <button
                              key={interest}
                              onClick={() => {
                                // Toggle logic would go here
                                fetchRecommendations();
                              }}
                              className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border transition-all ${
                                interests.includes(interest) ? "bg-gold text-charcoal border-gold" : "border-white/10 text-cream/30 hover:border-gold/50"
                              }`}
                            >
                              {interest}
                            </button>
                          ))}
                       </div>
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <ShieldCheck className="w-4 h-4 text-gold" />
                      <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-cream/60">Security Protocols</h3>
                    </div>
                    <div className="bg-charcoal/20 border border-white/5 p-8 flex justify-between items-center">
                       <div>
                         <h4 className="text-lg font-serif">Multi-Factor Scholarship</h4>
                         <p className="text-xs text-cream/30">Add an extra layer of protection to your academic records.</p>
                       </div>
                       <Button variant="outline" className="border-white/10 rounded-none h-10 px-6 uppercase tracking-widest text-[9px] font-bold">
                         Engage
                       </Button>
                    </div>
                  </section>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
