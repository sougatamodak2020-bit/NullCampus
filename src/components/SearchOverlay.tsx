import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, BookOpen, GraduationCap, Map, Users, Sparkles, Compass, Shield, Award, Terminal } from "lucide-react";
import { COURSES } from "../data/courses";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Search indexing
  const results = (() => {
    if (!query) return null;

    const lowerQuery = query.toLowerCase();

    // 1. Courses
    const matchedCourses = COURSES.filter(course => 
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.category?.toLowerCase().includes(lowerQuery) ||
      course.faculty.toLowerCase().includes(lowerQuery) ||
      course.level.toLowerCase().includes(lowerQuery)
    ).map(course => ({
      ...course,
      type: "course" as const,
      link: `/courses/${course.slug}`,
      icon: BookOpen
    }));

    // 2. Hubs & Pages
    const hubs = [
      { name: "Academic Catalogue", description: "Filter & search all certified disciplines", link: "/courses", keywords: "registry level beginner syllabus fee courses registry", icon: GraduationCap },
      { name: "Community Hub", description: "Interaction with fellow scholars and alumni", link: "/community", keywords: "forum chat members join group peer", icon: Compass },
      { name: "Academic Achievements", description: "Check leaderboards, certificates, & milestones", link: "/achievements", keywords: "ranks badges top rewards grading tier trophies", icon: Award },
      { name: "Control Tower", description: "Student control schedules and active lessons", link: "/dashboard", keywords: "profile lessons track progression schedule progress", icon: Shield },
      { name: "Administrative Module", description: "School configurations & records panel", link: "/admin", keywords: "db admin registry edit records setup system manager", icon: Terminal },
      { name: "Neural Connect Profile", description: "Sign in or create an scholar identity", link: "/auth", keywords: "signin signup login register apply credential passphrase", icon: Sparkles }
    ];

    const matchedHubs = hubs.filter(hub => 
      hub.name.toLowerCase().includes(lowerQuery) ||
      hub.description.toLowerCase().includes(lowerQuery) ||
      hub.keywords.toLowerCase().includes(lowerQuery)
    ).map(hub => ({
      ...hub,
      type: "hub" as const,
      icon: hub.icon
    }));

    // 3. Faculty members
    const faculty = [
      { name: "John Doe", role: "Senior Full-Stack Developer", spec: "Modern Web Architectures", keywords: "web html javascript css developer react react-spline template", link: "/courses?search=John+Doe" },
      { name: "Jane Smith", role: "Lead UX Designer", spec: "Human-Centric Design", keywords: "design ui ux figma wireframe graphics layout structure beauty figma-viewer", link: "/courses?search=Jane+Smith" },
      { name: "Mike Johnson", role: "Data Science Lead", spec: "Predictive Analytics", keywords: "data machine learning neural python math statistics analytics models AI artificial", link: "/courses?search=Mike+Johnson" }
    ];

    const matchedFaculty = faculty.filter(f => 
      f.name.toLowerCase().includes(lowerQuery) ||
      f.role.toLowerCase().includes(lowerQuery) ||
      f.spec.toLowerCase().includes(lowerQuery) ||
      f.keywords.toLowerCase().includes(lowerQuery)
    ).map(f => ({
      ...f,
      type: "faculty" as const,
      icon: Users
    }));

    return {
      courses: matchedCourses,
      hubs: matchedHubs,
      faculty: matchedFaculty,
      hasResults: matchedCourses.length > 0 || matchedHubs.length > 0 || matchedFaculty.length > 0
    };
  })();

  const handleItemClick = (link: string) => {
    navigate(link);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="global-search-overlay" className="fixed inset-0 z-[999] flex items-start justify-center p-4 md:p-24">
          {/* Ambient Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-xl"
          />

          {/* Search Box */}
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl bg-charcoal/95 border border-white/10 rounded-none shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden relative z-10 mt-12 md:mt-0"
          >
            {/* Top Border Accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-burgundy via-gold to-burgundy" />

            {/* Input Wrapper */}
            <div className="flex items-center gap-4 p-6 border-b border-white/5 bg-charcoal">
              <Search className="w-5 h-5 text-gold/60 shrink-0" />
              <input 
                ref={inputRef}
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type keywords to query NullCampus archive..." 
                className="w-full bg-transparent text-cream placeholder-cream/35 text-lg font-light focus:outline-none focus:ring-0"
              />
              {query && (
                <button 
                  onClick={() => setQuery("")}
                  className="text-cream/30 hover:text-gold transition-colors p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button 
                onClick={onClose}
                className="border border-white/10 text-cream/40 hover:text-gold hover:border-gold/30 px-3 py-1 text-[9px] font-mono uppercase tracking-widest transition-all"
              >
                Esc
              </button>
            </div>

            {/* Content Body */}
            <div className="max-h-[60vh] overflow-y-auto p-8 custom-scrollbar">
              {!query ? (
                // Initial State: suggestions & shortcuts
                <div className="space-y-8 animate-fade-in">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold/60 mb-4">Prompt Suggestions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        { text: "Web Development", query: "web development" },
                        { text: "User Experience Design", query: "design fundamentals" },
                        { text: "Predictive Analytics with Python", query: "python" },
                        { text: "Distinguished Academic Faculty", query: "doe smith johnson" }
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => setQuery(item.query)}
                          className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 hover:border-gold/20 hover:bg-white/10 transition-all text-left text-[11px] text-cream/80 group rounded-none"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-gold/40 group-hover:text-gold transition-colors" />
                          <span className="font-mono">{item.text}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Hotkeys */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-cream/30 uppercase tracking-widest font-mono">
                    <span className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-gold/30" />
                      NullCampus Unified Indexer v1.4
                    </span>
                    <span className="hidden sm:inline">Use ↑↓ and enter to select</span>
                  </div>
                </div>
              ) : results?.hasResults ? (
                // Active results list
                <div className="space-y-8">
                  {/* Categorized Course results */}
                  {results.courses.length > 0 && (
                    <div>
                      <h4 className="text-[9px] uppercase tracking-[0.3em] text-gold/40 mb-3 font-semibold">Registry Disciplines</h4>
                      <div className="space-y-2">
                        {results.courses.map(course => {
                          const IconComp = course.icon;
                          return (
                            <div
                              key={course.id}
                              onClick={() => handleItemClick(course.link)}
                              className="group p-4 bg-white/5 border border-white/5 hover:border-gold/30 hover:bg-gold/5 transition-all duration-300 flex items-center justify-between cursor-pointer rounded-none"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-burgundy/40 border border-gold/15 flex items-center justify-center shrink-0">
                                  <IconComp className="w-4 h-4 text-gold" />
                                </div>
                                <div className="text-left">
                                  <h5 className="font-serif text-cream group-hover:text-gold transition-colors">{course.title}</h5>
                                  <p className="text-[10px] text-cream/40 line-clamp-1">{course.description}</p>
                                </div>
                              </div>
                              <div className="text-right flex flex-col items-end gap-1 font-mono shrink-0">
                                <span className="text-[9px] uppercase bg-gold/10 text-gold px-2 py-0.5 tracking-wider">{course.level}</span>
                                <span className="text-[10px] text-cream/50">{course.duration}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Categorized Hubs results */}
                  {results.hubs.length > 0 && (
                    <div>
                      <h4 className="text-[9px] uppercase tracking-[0.3em] text-gold/40 mb-3 font-semibold">Index Pages & Modules</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {results.hubs.map((hub, idx) => {
                          const IconComp = hub.icon;
                          return (
                            <div
                              key={idx}
                              onClick={() => handleItemClick(hub.link)}
                              className="group p-4 bg-white/5 border border-white/5 hover:border-gold/30 hover:bg-gold/5 transition-all duration-300 flex items-center gap-4 cursor-pointer rounded-none text-left"
                            >
                              <div className="w-8 h-8 rounded-none border border-white/10 flex items-center justify-center group-hover:border-gold/30 transition-colors bg-charcoal">
                                <IconComp className="w-4 h-4 text-cream/40 group-hover:text-gold transition-colors" />
                              </div>
                              <div>
                                <h5 className="text-[11px] font-bold text-cream uppercase tracking-wider group-hover:text-gold transition-colors">{hub.name}</h5>
                                <p className="text-[10px] text-cream/40 line-clamp-1">{hub.description}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Faculty results */}
                  {results.faculty.length > 0 && (
                    <div>
                      <h4 className="text-[9px] uppercase tracking-[0.3em] text-gold/40 mb-3 font-semibold">Distinguished Faculty</h4>
                      <div className="space-y-2">
                        {results.faculty.map((f, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleItemClick(f.link)}
                            className="group p-4 bg-white/5 border border-white/5 hover:border-gold/20 hover:bg-gold/5 transition-all flex items-center justify-between cursor-pointer rounded-none text-left"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-8 h-8 bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                                <Users className="w-4 h-4 text-gold" />
                              </div>
                              <div>
                                <h5 className="font-serif text-cream group-hover:text-gold transition-colors">{f.name}</h5>
                                <p className="text-[10px] text-cream/40 font-mono">{f.role} — <span className="text-gold/60">{f.spec}</span></p>
                              </div>
                            </div>
                            <span className="text-[10px] text-gold hover:underline underline-offset-4 hidden sm:inline uppercase font-bold tracking-widest">
                              Faculty Registry &gt;
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Query active, no matching results found
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border border-dashed border-white/10 flex items-center justify-center mb-4">
                    <Search className="w-5 h-5 text-cream/10" />
                  </div>
                  <h4 className="text-cream font-serif text-lg mb-1">No index entries match term</h4>
                  <p className="text-[10.5px] uppercase tracking-widest text-cream/30 font-bold max-w-sm">
                    "{query}" did not yield answers in the central repository database. Check standard spelling keywords.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
