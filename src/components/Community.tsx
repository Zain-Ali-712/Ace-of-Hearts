"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import { useRef } from "react";

export default function Community() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.03, 0.08, 0.03]);

  return (
    <section id="community" ref={containerRef} className="py-24 bg-white relative overflow-hidden">
      {/* Background Atmosphere - Decorative "IMPACT" Text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          style={{ y: bgY, opacity: 0.1 }}
          className="absolute top-1/2 right-[-5%] w-full h-full pointer-events-none select-none -translate-y-1/2"
        >
          <span className="text-[30vw] font-serif font-black leading-none text-transparent"
            style={{ WebkitTextStroke: '6px rgba(10, 31, 64, 0.8)' }}>
            IMPACT
          </span>
        </motion.div>
        
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">

          {/* Left Side: Direct Content */}
          <div className="flex-1 w-full max-w-xl order-2 lg:order-1">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[9px] font-sans font-bold uppercase tracking-widest">
                Making Impact
              </div>

              {/* Expanded Heading - 4-7 words */}
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
            Our Community <br />
            <span className="text-primary">Impact.</span>
          </h2>

              <p className="text-lg text-neutral-600 font-sans font-medium leading-relaxed max-w-md">
                Ace of Hearts is more than just individual training. We believe in strengthening the bonds between people and pets within our shared spaces through local involvement and community care.
              </p>

              {/* Redesigned Impact Integration Card */}
              <div className="pt-4">
                <div className="bg-white p-6 rounded-[2rem] border border-neutral-300 shadow-xl shadow-black/[0.03] space-y-6">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Heart size={20} fill="currentColor" />
                      </div>
                      <span className="text-sm font-bold text-black uppercase tracking-widest">Our Mission</span>
                    </div>
                    <Button variant="link" className="text-primary font-bold text-xs p-0 group h-auto">
                      View Stories <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-neutral-100 overflow-hidden shadow-md">
                          <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="Supporter" className="w-full h-full object-cover" />
                        </div>
                      ))}
                      <div className="w-12 h-12 rounded-full border-4 border-white bg-primary text-white flex items-center justify-center text-[10px] font-bold shadow-md">
                        50+
                      </div>
                    </div>
                    <p className="text-xs text-neutral-500 font-bold max-w-[120px] leading-tight uppercase tracking-wider">
                      Trusted by local families
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Enhanced Overlapping Distorted Image Boxes */}
          <div className="flex-1 w-full relative min-h-[450px] lg:min-h-[550px] order-1 lg:order-2">
            {/* Box 1 (Top Left) */}
            <div className="absolute top-0 left-0 w-64 h-64 sm:w-80 sm:h-80 group z-10">
              <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <path fill="currentColor" className="text-primary" d="M40,20 C10,20 10,60 20,90 C10,140 50,180 90,170 C140,180 180,140 170,90 C180,50 140,10 90,20 C60,10 40,20 40,20" />
                </svg>
              </div>
              <div className="relative w-full h-full overflow-hidden [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] group-hover:rounded-2xl transition-all duration-1000 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-[10px] border-white transform group-hover:scale-105 group-hover:-rotate-3 pointer-events-none">
                <img
                  src="/com-1.jpg"
                  alt="Community 1"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800")}
                />
              </div>
            </div>

            {/* Box 2 (Bottom Right / Overlapping) */}
            <div className="absolute bottom-24 right-[-24] w-56 h-56 sm:w-72 sm:h-72 group z-20">
              <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <path fill="currentColor" className="text-primary/60" d="M30,50 C10,90 20,180 90,170 C160,180 190,90 170,50 C150,10 50,10 30,50" />
                </svg>
              </div>
              <div className="relative w-full h-full overflow-hidden [border-radius:40%_60%_70%_30%/30%_70%_40%_60%] group-hover:rounded-2xl transition-all duration-1000 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-[10px] border-white transform hover:scale-105 pointer-events-none">
                <img
                  src="/com-2.jpg"
                  alt="Community 2"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800")}
                />
              </div>
            </div>

            {/* Image 3 (Bottom Left/Overlap) */}
            <div className="absolute bottom-0 left-4 lg:left-4 sm:left-40 w-48 h-48 sm:w-70 sm:h-70 group z-20">
              <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <path fill="currentColor" className="text-primary/40" d="M20,40 C10,90 50,170 100,160 C150,170 180,90 170,40 C160,10 40,10 20,40" />
                </svg>
              </div>
              <div className="relative w-full h-full overflow-hidden [border-radius:70%_30%_50%_50%/50%_50%_70%_30%] group-hover:rounded-2xl transition-all duration-1000 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-[10px] border-white transform hover:scale-105 hover:rotate-2 pointer-events-none">
                <img
                  src="/com-3.jpg"
                  alt="Community 3"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => (e.currentTarget.src = "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800")}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
