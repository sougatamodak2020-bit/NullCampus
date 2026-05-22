import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Database, Plus, Edit, Trash2, Users, 
  BookOpen, LayoutDashboard, Search,
  CheckCircle, XCircle, Loader2, Sparkles,
  ChevronRight, Save, X
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { CourseForm } from "../components/admin/CourseForm";
import { supabase } from "../lib/supabase";

import { COURSES } from "../data/courses";

import { checkSupabaseConnection, isSupabaseConfigured } from "../lib/supabase";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("catalog");
  const [isAdding, setIsAdding] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbStatus, setDbStatus] = useState<"checking" | "connected" | "failed" | "demo">(isSupabaseConfigured ? "checking" : "demo");
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    async function verifyConnection() {
      if (!isSupabaseConfigured) return;
      
      const result = await checkSupabaseConnection();
      if (result.success) {
        setDbStatus("connected");
      } else {
        setDbStatus("failed");
        setDbError(result.message || "Unknown connectivity error");
      }
    }
    
    verifyConnection();
  }, []);
  
  // Real management state
  const [courses, setCourses] = useState(COURSES.map(c => ({
    id: c.id,
    title: c.title,
    category: c.category || "General",
    price: c.price,
    enrollments: parseInt(c.enrollments?.replace(',', '') || "0"),
    description: c.description,
    faculty: c.faculty,
    instructorRole: c.instructorRole,
    image: c.image,
    level: c.level,
    duration: c.duration,
    originalPrice: c.originalPrice
  })));

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to terminate this discipline?")) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const handleSaveCourse = (values: any) => {
    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      if (editingCourse) {
        setCourses(courses.map(c => 
          c.id === editingCourse.id 
            ? { ...c, ...values, enrollments: c.enrollments } 
            : c
        ));
      } else {
        const newCourse = {
          id: Math.random().toString(36).substr(2, 9),
          ...values,
          slug: values.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          enrollments: 0
        };
        setCourses([newCourse, ...courses]);
      }
      setIsSubmitting(false);
      setIsAdding(false);
      setEditingCourse(null);
    }, 1000);
  };

  return (
    <div className="bg-background min-h-screen text-cream pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-12">
        <header className="mb-16 border-b border-white/5 pb-12 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-4 h-4 text-gold" />
              <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px]">Administrative Protocol</span>
            </div>
            <h1 className="text-6xl font-serif">Faculty <span className="text-gold italic">Control</span></h1>
            {dbStatus === "demo" && (
              <div className="mt-4 flex items-center gap-2 text-gold/60 text-[9px] uppercase font-bold tracking-widest border border-gold/20 p-2 w-fit">
                <Sparkles className="w-3 h-3" />
                Preview Mode: Local Storage Active
              </div>
            )}
            {dbStatus === "failed" && (
              <div className="mt-4 flex items-center gap-2 p-3 bg-burgundy/10 border border-burgundy/20 text-burgundy text-[10px] uppercase font-bold tracking-widest animate-pulse">
                <XCircle className="w-3 h-3" />
                Connection Failed: {dbError?.includes('authentication failed') ? "Authentication Protocol Failure (Reset password in platform settings)" : dbError}
              </div>
            )}
            {dbStatus === "connected" && (
              <div className="mt-4 flex items-center gap-2 text-gold/40 text-[9px] uppercase font-bold tracking-widest">
                <CheckCircle className="w-3 h-3 text-green-500" />
                Node Online: Secure Connection Established
              </div>
            )}
          </div>
          <div className="flex gap-4">
             <Button variant="outline" className="border-white/10 rounded-none h-12 px-6 uppercase tracking-widest text-[10px] font-bold">
               Audit Logs
             </Button>
             <Dialog 
              open={isAdding || !!editingCourse} 
              onOpenChange={(open) => {
                if (!open) {
                  setIsAdding(false);
                  setEditingCourse(null);
                }
              }}
             >
               <DialogTrigger
                 render={
                   <Button 
                    onClick={() => setIsAdding(true)}
                    className="bg-gold text-charcoal hover:bg-gold/90 rounded-none h-12 px-8 uppercase tracking-widest text-[10px] font-bold flex gap-2"
                   >
                     <Plus className="w-4 h-4" /> Add New Discipline
                   </Button>
                 }
               />
               <DialogContent className="bg-background border-gold/20 text-cream max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-hide rounded-none">
                 <DialogHeader className="mb-8 border-b border-white/5 pb-6">
                   <DialogTitle className="text-3xl font-serif">
                     Registry <span className="text-gold italic">{editingCourse ? "Modification" : "Admission"}</span>
                   </DialogTitle>
                 </DialogHeader>
                 <CourseForm 
                   onSubmit={handleSaveCourse} 
                   isLoading={isSubmitting} 
                   initialValues={editingCourse}
                 />
               </DialogContent>
             </Dialog>
          </div>
        </header>

        <div className="flex gap-12">
           {/* Sidebar */}
           <aside className="w-64 space-y-2">
              {[
                { id: "catalog", label: "Registry Catalog", icon: BookOpen },
                { id: "students", label: "Scholar Registry", icon: Users },
                { id: "analytics", label: "Growth Analytics", icon: LayoutDashboard },
              ].map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-4 p-5 text-[10px] uppercase tracking-widest font-bold border transition-all ${
                    activeTab === tab.id ? "bg-gold text-charcoal border-gold" : "bg-charcoal/20 border-white/5 text-cream/40 hover:text-gold"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
           </aside>

           {/* Main */}
           <div className="flex-1">
              {activeTab === "catalog" && (
                <div className="space-y-6">
                   <div className="relative mb-10">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30" />
                      <input 
                        type="text" 
                        placeholder="Search Registry..." 
                        className="w-full bg-charcoal/30 border border-white/10 h-16 pl-14 pr-6 text-sm focus:outline-none focus:border-gold/50"
                      />
                   </div>

                   <div className="border border-white/5 bg-charcoal/20">
                      <table className="w-full text-left">
                        <thead className="border-b border-white/5 bg-white/5">
                           <tr>
                              <th className="p-6 text-[10px] uppercase tracking-widest text-cream/40 font-bold">Course Title</th>
                              <th className="p-6 text-[10px] uppercase tracking-widest text-cream/40 font-bold">Faculty</th>
                              <th className="p-6 text-[10px] uppercase tracking-widest text-cream/40 font-bold">Enrollments</th>
                              <th className="p-6 text-[10px] uppercase tracking-widest text-cream/40 font-bold text-right">Actions</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                           {courses.map(course => (
                             <tr key={course.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-6">
                                   <div className="text-cream font-serif text-lg">{course.title}</div>
                                   <div className="text-[10px] text-gold/60 uppercase tracking-widest mt-1">{course.category}</div>
                                </td>
                                <td className="p-6 text-sm text-cream/60">Prof. Alistair</td>
                                <td className="p-6">
                                   <div className="text-xl text-cream/80">{course.enrollments.toLocaleString()}</div>
                                </td>
                                <td className="p-6 text-right">
                                   <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                      <button 
                                        onClick={() => setEditingCourse(course)}
                                        className="p-2 border border-white/10 text-cream/40 hover:text-gold hover:border-gold transition-all"
                                      >
                                         <Edit className="w-4 h-4" />
                                      </button>
                                      <button 
                                        onClick={() => handleDelete(course.id)}
                                        className="p-2 border border-white/10 text-cream/40 hover:text-burgundy hover:border-burgundy transition-all"
                                      >
                                         <Trash2 className="w-4 h-4" />
                                      </button>
                                   </div>
                                </td>
                             </tr>
                           ))}
                        </tbody>
                      </table>
                   </div>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
