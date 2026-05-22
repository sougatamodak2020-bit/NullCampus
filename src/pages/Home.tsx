import { motion } from "motion/react";
import { ArrowRight, Shield, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import Hero from "../components/Hero";
import { CourseCard, Course } from "../components/CourseCard";

import { COURSES } from "../data/courses";

export const featuredCourses = COURSES;

export default function Home() {
  return (
    <div className="bg-background transition-colors duration-300">
      <Hero />
      
      {/* Featured Courses Section */}
      <section className="py-20 md:py-40 bg-muted/30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-24 gap-8 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] mb-6 flex items-center gap-3">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 32 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="h-px bg-gold/50" 
                />
                Featured Disciplines
              </div>
              <h2 className="text-5xl md:text-6xl font-serif text-foreground">Start learning with our most popular <span className="text-gold italic">courses</span></h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <Link to="/courses">
                <Button variant="outline" className="border-gold/20 text-gold hover:bg-gold hover:text-primary-foreground h-16 px-10 rounded-none font-bold tracking-[0.2em] text-[10px] uppercase flex gap-4 transition-all group">
                  View All Courses
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
          >
            {featuredCourses.map((course) => (
              <motion.div
                key={course.id}
                variants={{
                  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section: Trusted by Thousands */}
      <section className="py-20 md:py-40 border-y border-foreground/5 relative overflow-hidden bg-muted/10 transition-colors">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
          <div className="text-center mb-12 md:mb-24">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] block mb-6">Global Resilience</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Trusted by <span className="text-gold italic">Thousands</span></h2>
            <p className="text-foreground/40 mt-4 md:mt-6 max-w-2xl mx-auto font-light leading-relaxed text-sm md:text-base">Join a thriving community of learners achieving their goals across the digital horizon.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
            {[
              { label: "Active Students", value: "10,000+", sub: "Learning Daily" },
              { label: "Courses Available", value: "150+", sub: "Expert-curated" },
              { label: "Expert Instructors", value: "48", sub: "Industry Professionals" },
              { label: "Completion Rate", value: "98%", sub: "Student Success" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-6 md:p-10 border border-foreground/5 bg-card backdrop-blur-sm group hover:border-gold/20 transition-all">
                <div className="text-[9px] md:text-[10px] text-gold font-bold uppercase tracking-widest mb-3 md:mb-4 opacity-60">{stat.label}</div>
                <div className="text-3xl md:text-5xl font-serif text-foreground mb-1 md:mb-2 group-hover:text-gold transition-colors">{stat.value}</div>
                <div className="text-[9px] md:text-[10px] text-foreground/30 uppercase tracking-widest">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-40 bg-background overflow-hidden relative transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:grid-cols-2 md:gap-24 items-center">
            <div>
              <span className="text-gold font-bold tracking-[0.4em] uppercase text-[10px] block mb-8 italic">Scholar Testaments</span>
              <h2 className="text-5xl md:text-6xl font-serif text-foreground mb-10 leading-tight">What Our <span className="text-gold italic">Students</span> Say.</h2>
              <p className="text-xl text-foreground/40 font-light leading-relaxed mb-12">Real stories from real learners who transformed their careers through the NullCampus methodology.</p>
              
              <div className="space-y-8">
                {[
                  { text: "NullCampus transformed my learning experience. The interactive courses are amazing!", author: "Sarah Johnson", role: "Computer Science Student" },
                  { text: "Best platform for self-paced learning. The community support is incredible.", author: "Mike Chen", role: "Data Science Enthusiast" }
                ].map((testimonial, idx) => (
                  <div key={idx} className="p-10 bg-muted/30 border-l-2 border-gold italic relative">
                    <p className="text-xl text-foreground/70 leading-relaxed mb-8">"{testimonial.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gold/20 border border-gold/10 flex items-center justify-center font-serif text-gold italic">
                        {testimonial.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                         <p className="text-sm font-serif text-foreground">{testimonial.author}</p>
                         <p className="text-[10px] text-foreground/40 uppercase tracking-widest">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 relative">
               <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full" />
               <div className="aspect-[3/4] bg-muted/20 border border-foreground/5 p-2 mt-12 relative z-10 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover filter grayscale opacity-60 dark:opacity-40" alt="Alumni" />
               </div>
               <div className="aspect-[3/4] bg-muted/20 border border-foreground/5 p-2 relative z-10 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover filter grayscale opacity-60 dark:opacity-40" alt="Alumni" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section: Ready to Start Journey */}
      <section className="py-20 md:py-40 relative overflow-hidden flex items-center bg-charcoal">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-transparent to-charcoal" />
        <div className="absolute inset-0 bg-burgundy/20" />
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* Floating Orbital Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[1200px] pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gold/5 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold/10 rounded-full border-dashed"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 text-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-[0.4em] md:tracking-[0.8em] uppercase text-[9px] md:text-[10px] block mb-6 md:mb-12 flex items-center justify-center gap-3 md:gap-6">
              <span className="h-px w-8 md:w-12 bg-gold/30" />
              Manifestation Awaits
              <span className="h-px w-8 md:w-12 bg-gold/30" />
            </span>
            
            <h2 className="text-3xl sm:text-6xl md:text-8xl font-serif text-cream mb-6 md:mb-10 leading-tight md:leading-none tracking-tighter">
              Ready to Start Your<br />
              <span className="relative inline-block mt-2">
                <span className="text-gold italic">Learning Journey?</span>
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="absolute -bottom-2 left-0 h-1 bg-gold/20"
                />
              </span>
            </h2>

            <p className="text-sm md:text-xl text-cream/40 mb-10 md:mb-16 font-light max-w-2xl mx-auto leading-relaxed border-x border-gold/10 px-4 md:px-8 py-4 bg-white/5 backdrop-blur-sm">
              Enlist in the NullCampus academic collective and transcend conventional learning boundaries. Your digital evolution commences now.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 w-full max-w-md mx-auto sm:max-w-none">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link to="/courses" className="w-full block">
                  <Button size="lg" className="w-full bg-gold text-charcoal hover:bg-gold/90 h-16 md:h-20 px-8 md:px-16 rounded-sm font-bold tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-[11px] uppercase shadow-[0_0_50px_rgba(212,175,55,0.2)] group relative overflow-hidden">
                    <span className="relative z-10 flex items-center justify-center gap-3 md:gap-4">
                      Browse Disciplines
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-2" />
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link to="/auth" className="w-full block">
                  <Button size="lg" variant="outline" className="w-full border-gold/30 text-gold hover:bg-gold/5 h-16 md:h-20 px-8 md:px-16 rounded-sm font-bold tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-[11px] uppercase group">
                    Get Started Free
                  </Button>
                </Link>
              </motion.div>
            </div>
            
            <div className="mt-12 md:mt-20 flex items-center justify-center gap-6 md:gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
               <Shield className="w-5 h-5 md:w-6 md:h-6 text-gold" />
               <Award className="w-5 h-5 md:w-6 md:h-6 text-gold" />
               <div className="text-[9px] md:text-[10px] text-gold font-bold uppercase tracking-[0.2em]">Verified Secure Portal</div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}