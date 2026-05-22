import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, User, ArrowUpRight, Sparkles } from "lucide-react";

export interface Course {
  id: string;
  title: string;
  faculty: string;
  level: string;
  duration: string;
  price: string;
  originalPrice?: string;
  image: string;
  slug: string;
  description?: string;
  rating?: number;
  reviews?: number;
  category?: string;
  tag?: string;
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <motion.div
      whileHover={{ y: -15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link to={`/courses/${course.slug}`}>
        <Card className="bg-charcoal/40 border-white/5 overflow-hidden relative backdrop-blur-md hover:border-gold/30 transition-all duration-500 shadow-2xl">
          {/* Accent Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/5 blur-[80px] group-hover:bg-gold/10 transition-colors" />
          
          <div className="relative h-72 overflow-hidden">
            <img 
              src={course.image} 
              alt={course.title}
              className="w-full h-full object-cover brightness-[0.7] group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-90" />
            
            <div className="absolute top-6 left-6 flex flex-col gap-2">
              <Badge className="bg-burgundy/90 text-gold border border-gold/20 backdrop-blur-md rounded-none px-4 py-1 text-[10px] uppercase tracking-widest font-bold">
                {course.level}
              </Badge>
              {course.tag && (
                <div className="flex items-center gap-2 px-3 py-1 bg-gold/90 border border-gold/20 backdrop-blur-md text-[9px] uppercase tracking-widest font-bold text-charcoal">
                   <Sparkles className="w-3 h-3" />
                   {course.tag}
                </div>
              )}
            </div>

            <div className="absolute bottom-6 left-6 right-6">
               <div className="flex items-center gap-3 mb-2">
                  <div className="h-px w-8 bg-gold/50" />
                  <span className="text-[9px] font-bold tracking-[.3em] text-gold uppercase italic">
                    {course.category || "General Discipline"}
                  </span>
               </div>
               <h3 className="text-3xl font-serif text-cream leading-tight">
                 {course.title}
               </h3>
               {course.rating && (
                 <div className="flex items-center gap-2 mt-3">
                   <div className="flex items-center gap-0.5">
                     {[1, 2, 3, 4, 5].map((i) => (
                       <Sparkles 
                         key={i} 
                         className={`w-3 h-3 ${i <= Math.round(course.rating || 0) ? "text-gold" : "text-white/10"}`} 
                       />
                     ))}
                   </div>
                   <span className="text-[10px] text-cream/40 font-bold uppercase tracking-widest">
                     {course.rating} ({course.reviews})
                   </span>
                 </div>
               )}
            </div>
            
            <div className="absolute top-6 right-6 w-12 h-12 bg-gold/10 border border-gold/20 backdrop-blur-sm flex items-center justify-center text-gold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
               <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>

          <CardContent className="p-8 pt-6 relative border-t border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex gap-8">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cream/30 font-bold">
                    <Clock className="w-3 h-3" /> Duration
                  </div>
                  <span className="text-sm text-cream/70 font-light italic">{course.duration}</span>
                </div>
                <div className="flex flex-col gap-1 text-right">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cream/30 font-bold justify-end">
                    <User className="w-3 h-3" /> Mentor
                  </div>
                  <span className="text-sm text-cream/70 font-light truncate max-w-[120px]">{course.faculty}</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                {course.originalPrice && (
                  <span className="text-[10px] text-cream/30 line-through mb-1">{course.originalPrice}</span>
                )}
                <div className="text-2xl font-serif text-gold group-hover:scale-110 transition-transform duration-500">{course.price}</div>
              </div>
            </div>
            
            {/* Visual Bar Accent */}
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-700" />
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
