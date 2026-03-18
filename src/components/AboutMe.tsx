import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutMe() {
  const [currentImg, setCurrentImg] = useState(0);
  const images = ["/pack-girl1.jpg", "/pack-girl2.jpg", "/pack-girl3.jpg"];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % images.length);
    }, 10000); // 10 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about-me" className="py-20 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Text - Site Standard */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] select-none">
          <span className="text-[25vw] font-serif font-black leading-none text-transparent"
            style={{ WebkitTextStroke: '5px rgba(10, 31, 64, 0.8)' }}>
            CERTIFIED
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Side: Smooth Carousel Image Portal */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 w-full relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] group">
              {/* Decorative Background Blob (matching theme) */}
              <div className="absolute -inset-4 bg-primary/5 rounded-[40%_60%_70%_30%/40%_40%_60%_50%] animate-pulse -z-10" />
              
              {/* Main Image Portal: Enhanced Premium Distorted Border */}
              <div className="relative w-full h-full overflow-hidden [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] shadow-[0_45px_100px_-20px_rgba(0,0,0,0.3)] border-[10px] border-white transition-all duration-700 group-hover:rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-neutral-100">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImg}
                    src={images[currentImg]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                    className="w-full h-full object-cover"
                    alt={`Olivia Wilson - Pack Walking ${currentImg + 1}`}
                  />
                </AnimatePresence>
              </div>
              
              {/* Bottom Badge */}
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl hidden md:block z-20">
                <div className="text-3xl font-bold font-serif leading-none">10+</div>
                <div className="text-[10px] uppercase tracking-widest font-bold mt-1 opacity-80">Years Exp.</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Clean Typography & Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex-1 w-full max-w-xl space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-[9px] font-sans font-bold uppercase tracking-widest">
                Our Journey
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
                Expert Care <br />
                <span className="text-primary">For Every Dog.</span>
              </h2>
            </div>

            <div className="space-y-6 text-neutral-500 font-sans font-medium text-lg leading-relaxed">
              <p>
                Founded by <span className="text-black font-bold">Olivia Wilson</span>, Ace of Hearts was born from a passion for understanding the unique language of dogs. Olivia is a certified trainer dedicated to building harmony between pets and their families.
              </p>
              <p>
                From puppy foundations to complex behavioral adjustments, we focus on positive reinforcement and clear communication. We don't just train dogs; we empower owners to lead with confidence and care.
              </p>
            </div>

            {/* Social & Action Row */}
            <div className="pt-4 flex flex-wrap items-center gap-8">
              <Button 
                onClick={() => window.location.href = "/about"}
                className="bg-black text-white hover:bg-primary px-8 py-6 rounded-full font-bold text-xs tracking-widest uppercase transition-all duration-500 shadow-xl group"
              >
                The Story <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              
               <div className="flex items-center gap-5">
                {[Facebook, Instagram].map((Icon, i) => (
                  <a 
                    key={i} 
                    href={i === 0 ? "https://facebook.com" : "https://instagram.com"} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center rounded-full border border-neutral-300 text-neutral-600 hover:text-primary hover:border-primary/40 transition-all hover:bg-primary/5 shadow-sm bg-white"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
