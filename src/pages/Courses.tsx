import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Filter, SlidersHorizontal, Users, Shield, Award, UserCheck, X, Check } from "lucide-react";
import { CourseCard, Course } from "../components/CourseCard";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";

import { COURSES } from "../data/courses";

const facultyMembers = [
  {
    name: "John Doe",
    role: "Senior Full-Stack Developer",
    specialty: "Modern Web Architectures",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Jane Smith",
    role: "Lead UX Designer",
    specialty: "Human-Centric Design",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    name: "Mike Johnson",
    role: "Data Science Lead",
    specialty: "Predictive Analytics",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Disciplines");
  const [selectedTier, setSelectedTier] = useState("All Tiers");
  const [showTiersDropdown, setShowTiersDropdown] = useState(false);
  const [showDisciplinesDropdown, setShowDisciplinesDropdown] = useState(false);

  const categories = ["All Disciplines", "Development", "Design", "Data Science", "Modern Alchemy"];
  const tiers = ["All Tiers", "Beginner", "Intermediate", "Certificate"];

  // Handle filtering
  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      // 1. Keyword search (title, description, faculty, category, level, modules)
      const matchesSearch = searchQuery === "" || 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.faculty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.level.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.modules?.some(mod => 
          mod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          mod.lessons.some(les => les.toLowerCase().includes(searchQuery.toLowerCase()))
        );

      // 2. Category matching
      const matchesCategory = selectedCategory === "All Disciplines" || 
        course.category?.toLowerCase() === selectedCategory.toLowerCase();

      // 3. Level/Tier matching
      const matchesTier = selectedTier === "All Tiers" || 
        course.level.toLowerCase() === selectedTier.toLowerCase();

      return matchesSearch && matchesCategory && matchesTier;
    });
  }, [searchQuery, selectedCategory, selectedTier]);

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-40 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <header className="mb-12 md:mb-24 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold tracking-[0.4em] uppercase text-[9px] md:text-[10px] mb-4 md:mb-6 flex items-center gap-3"
          >
            <Shield className="w-4 h-4" />
            Official Academic Registry
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-8xl font-serif text-cream mb-6 md:mb-8 leading-none uppercase tracking-tighter"
          >
            Featured <span className="text-gold italic">Courses</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-cream/40 max-w-2xl font-light leading-relaxed italic"
          >
            Start learning with our most popular disciplines. Each course is a path to intellectual dominance, led by the world's most distinguished scholars.
          </motion.p>
        </header>

        {/* Category Filters adapted for mobile swipe navigation with hide scrollbar utilities */}
        <div className="flex flex-row items-center overflow-x-auto justify-start lg:justify-center gap-2 md:gap-6 mb-16 md:mb-32 border-y border-white/5 py-4 md:py-10 bg-charcoal/10 relative overflow-hidden group scrollbar-none -mx-4 px-4 md:mx-0 md:px-0">
           <div className="absolute inset-0 bg-gold/5 translate-y-full group-hover:translate-y-0 transition-transform duration-1000 opacity-20 pointer-events-none" />
           {categories.map((cat) => {
             const isActive = selectedCategory === cat;
             return (
               <button 
                 key={cat}
                 onClick={() => {
                   setSelectedCategory(cat);
                   // Reset potential sub-dropdowns
                   setShowDisciplinesDropdown(false);
                 }}
                 className={`h-11 px-6 md:px-10 shrink-0 rounded-none text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] transition-all relative group/btn ${
                   isActive 
                    ? 'text-gold' 
                    : 'text-cream/30 hover:text-gold'
                 }`}
               >
                 {cat}
                 {isActive && <motion.span layoutId="activeCategoryBorder" className="absolute bottom-[-16px] md:bottom-[-10px] left-1/3 right-1/3 h-[2px] bg-gold" />}
               </button>
             );
           })}
        </div>

        {/* Faculty Highlights */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-cream/60">Distinguished Faculty</h2>
            <div className="h-px grow bg-white/5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {facultyMembers.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSearchQuery(member.name)}
              >
                <div className="flex items-center gap-6 p-6 border border-white/5 bg-charcoal/30 hover:border-gold/30 transition-all">
                  <Avatar className="h-16 w-16 border border-gold/20">
                    <AvatarImage src={member.image} />
                    <AvatarFallback className="bg-burgundy text-gold font-serif">{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="text-cream font-serif text-lg group-hover:text-gold transition-colors">{member.name}</h4>
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest font-bold mb-1">{member.role}</p>
                    <p className="text-[10px] text-gold italic">{member.specialty}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Filter Registry */}
        <div className="flex flex-col lg:flex-row gap-4 md:gap-8 mb-8 items-center relative z-20 w-full">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-cream/20" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search registry by discipline, faculty, or tier..." 
              className="w-full bg-charcoal border border-white/5 h-16 md:h-20 pl-11 md:pl-16 pr-10 md:pr-12 text-cream focus:outline-none focus:border-gold/30 transition-all font-light text-sm md:text-base"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-cream/30 hover:text-gold transition-colors"
                title="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex gap-3 md:gap-4 w-full lg:w-auto relative">
             {/* Disciplines Quick Select Dropdown */}
             <div className="relative grow lg:grow-0">
               <Button 
                onClick={() => {
                  setShowDisciplinesDropdown(!showDisciplinesDropdown);
                  setShowTiersDropdown(false);
                }}
                variant="outline" 
                className={`h-16 md:h-20 px-4 md:px-10 border-white/5 bg-charcoal text-cream/60 flex items-center justify-center gap-2 md:gap-4 hover:text-gold hover:border-gold/20 transition-all w-full text-[9px] md:text-[10px] uppercase font-bold tracking-[0.15em] md:tracking-[0.2em] ${selectedCategory !== "All Disciplines" ? "border-gold/30 text-gold" : ""}`}
               >
                  <Filter className="w-3.5 h-3.5" />
                  <span>
                    {selectedCategory === "All Disciplines" ? "Disciplines" : selectedCategory}
                  </span>
               </Button>
               <AnimatePresence>
                 {showDisciplinesDropdown && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: 10 }}
                     className="absolute top-18 md:top-24 left-0 lg:right-0 lg:left-auto w-64 bg-charcoal border border-white/10 p-2 z-[60] shadow-2xl backdrop-blur-xl"
                   >
                     {categories.map((cat) => (
                       <button
                         key={cat}
                         onClick={() => {
                           setSelectedCategory(cat);
                           setShowDisciplinesDropdown(false);
                         }}
                         className="w-full text-left px-4 py-3 text-[10px] uppercase tracking-[0.1em] font-bold text-cream/60 hover:text-gold hover:bg-white/5 transition-all flex items-center justify-between"
                       >
                         {cat}
                         {selectedCategory === cat && <Check className="w-3" />}
                       </button>
                     ))}
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>

             {/* Mastery Tiers Quick Select Dropdown */}
             <div className="relative grow lg:grow-0">
               <Button 
                onClick={() => {
                  setShowTiersDropdown(!showTiersDropdown);
                  setShowDisciplinesDropdown(false);
                }}
                variant="outline" 
                className={`h-16 md:h-20 px-4 md:px-10 border-white/5 bg-charcoal text-cream/60 flex items-center justify-center gap-2 md:gap-4 hover:text-gold hover:border-gold/20 transition-all w-full text-[9px] md:text-[10px] uppercase font-bold tracking-[0.15em] md:tracking-[0.2em] ${selectedTier !== "All Tiers" ? "border-gold/30 text-gold" : ""}`}
               >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>
                    {selectedTier === "All Tiers" ? "Mastery Tiers" : selectedTier}
                  </span>
               </Button>
               <AnimatePresence>
                 {showTiersDropdown && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: 10 }}
                     className="absolute top-18 md:top-24 right-0 w-64 bg-charcoal border border-white/10 p-2 z-[60] shadow-2xl backdrop-blur-xl"
                   >
                     {tiers.map((tier) => (
                       <button
                         key={tier}
                         onClick={() => {
                           setSelectedTier(tier);
                           setShowTiersDropdown(false);
                         }}
                         className="w-full text-left px-4 py-3 text-[10px] uppercase tracking-[0.1em] font-bold text-cream/60 hover:text-gold hover:bg-white/5 transition-all flex items-center justify-between"
                       >
                         {tier}
                         {selectedTier === tier && <Check className="w-3" />}
                       </button>
                     ))}
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>
        </div>

        {/* Active Filter Indicators */}
        {(selectedCategory !== "All Disciplines" || selectedTier !== "All Tiers" || searchQuery !== "") && (
          <div className="flex flex-wrap items-center gap-3 mb-16 relative z-10">
            <span className="text-[9px] uppercase tracking-widest text-cream/30 font-bold ml-1">Active Criteria:</span>
            {searchQuery && (
              <span className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[10px] text-gold font-mono">
                Keyword: "{searchQuery}"
                <button onClick={() => setSearchQuery("")} className="hover:text-white transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedCategory !== "All Disciplines" && (
              <span className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[10px] text-gold font-mono">
                Category: {selectedCategory}
                <button onClick={() => setSelectedCategory("All Disciplines")} className="hover:text-white transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedTier !== "All Tiers" && (
              <span className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[10px] text-gold font-mono">
                Tier: {selectedTier}
                <button onClick={() => setSelectedTier("All Tiers")} className="hover:text-white transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button 
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All Disciplines");
                setSelectedTier("All Tiers");
              }}
              className="text-[10px] text-cream/40 hover:text-gold underline underline-offset-4 transition-colors uppercase tracking-[0.1em] font-bold ml-2"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Results Info */}
        <div className="mb-10 text-[10px] uppercase font-bold tracking-[0.2em] text-cream/40 flex items-center justify-between">
          <span>Found {filteredCourses.length} discipline{filteredCourses.length !== 1 ? 's' : ''}</span>
          {filteredCourses.length === 0 && <span className="text-gold animate-pulse">Try modifying search criteria</span>}
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 min-h-[400px]">
           <AnimatePresence mode="popLayout">
             {filteredCourses.length === 0 ? (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="col-span-full flex flex-col items-center justify-center p-20 border border-dashed border-white/10 bg-charcoal/10"
               >
                 <Search className="w-10 h-10 text-gold/30 mb-6" />
                 <h3 className="text-xl font-serif text-cream mb-2">No registry entries found</h3>
                 <p className="text-[10px] uppercase tracking-widest text-cream/40 font-bold max-w-md text-center leading-relaxed">
                   The parameters entered did not return any certified disciplines. Please reset filters or query terms.
                 </p>
                 <Button 
                   onClick={() => {
                     setSearchQuery("");
                     setSelectedCategory("All Disciplines");
                     setSelectedTier("All Tiers");
                   }}
                   variant="outline" 
                   className="mt-8 border-gold/20 text-gold hover:bg-gold hover:text-charcoal rounded-none"
                 >
                   Reset Search Registry
                 </Button>
               </motion.div>
             ) : (
               filteredCourses.map((course, idx) => (
                 <motion.div
                   key={course.id}
                   layout
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.95 }}
                   transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                 >
                   <CourseCard course={course} />
                 </motion.div>
               ))
             )}
           </AnimatePresence>
        </div>

        {/* Stats / Proof */}
        <div className="mt-20 md:mt-40 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12 p-6 sm:p-12 md:p-16 border border-white/5 bg-charcoal/20 backdrop-blur-sm">
           <div className="text-center">
              <UserCheck className="w-8 h-8 text-gold mx-auto mb-4" />
              <div className="text-4xl font-serif text-cream mb-2">98%</div>
              <p className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Retention Rate</p>
           </div>
           <div className="text-center">
              <Award className="w-8 h-8 text-gold mx-auto mb-4" />
              <div className="text-4xl font-serif text-cream mb-2">12+</div>
              <div className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Global Awards</div>
           </div>
           <div className="text-center">
              <Users className="w-8 h-8 text-gold mx-auto mb-4" />
              <div className="text-4xl font-serif text-cream mb-2">80+</div>
              <div className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Active Mentors</div>
           </div>
           <div className="text-center">
              <Shield className="w-8 h-8 text-gold mx-auto mb-4" />
              <div className="text-4xl font-serif text-cream mb-2">IV</div>
              <div className="text-[10px] uppercase tracking-widest text-cream/40 font-bold">Accreditation Tier</div>
           </div>
        </div>

        <div className="mt-32 flex justify-center">
           <Button 
             onClick={() => {
               setSearchQuery("");
               setSelectedCategory("All Disciplines");
               setSelectedTier("All Tiers");
             }}
             variant="ghost" 
             className="h-16 px-16 border border-white/5 text-gold hover:bg-gold/5 transition-all text-[11px] font-bold tracking-[0.3em] uppercase"
           >
              Show Full Academic Registry ({COURSES.length})
           </Button>
        </div>
      </div>
    </div>
  );
}
