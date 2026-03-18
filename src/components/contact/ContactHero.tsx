"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useRef } from "react";

const contactPoints = [
  {
    icon: Mail,
    label: "Digital Archive",
    value: "hello@aceofhearts.com",
    tag: "Priority"
  },
  {
    icon: Phone,
    label: "Direct Command",
    value: "+1 (555) 0123 4567",
    tag: "Active"
  },
  {
    icon: MapPin,
    label: "HQ Terminal",
    value: "Ace of Hearts, London, UK",
    tag: "Global"
  }
];

export default function ContactHero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToForm = () => {
    const element = document.getElementById("contact-form");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={containerRef} className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#eff6ff] pt-24 pb-12">
      {/* Immersive Background Architecture */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Advanced Blue Mesh Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/10" />
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]" />
        
        {/* Fine Architectural Grid */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(#0a1f40 1px, transparent 1px), linear-gradient(90deg, #0a1f40 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
        
        {/* Atmospheric Glows */}
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-white/[0.3] rounded-full blur-[140px]" />

        {/* Large Atmospheric Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] select-none text-center">
          <motion.h2 
            className="text-[35vw] font-serif font-black leading-none text-transparent uppercase whitespace-nowrap"
            style={{ WebkitTextStroke: '2px rgba(10, 31, 64, 1)' }}>
            CONNECT
          </motion.h2>
        </div>

        {/* Coordinate Markers */}
        <div className="absolute top-24 right-12 text-[9px] font-mono text-primary/40 uppercase tracking-[0.4em] text-right">
          Link: Established <br /> SEC: Archive-Contact
        </div>
        <div className="absolute bottom-24 left-12 text-[9px] font-mono text-primary/40 uppercase tracking-[0.4em]">
          ACC: 51.5074° N, 0.1278° W <br /> Status: Active
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Title Block */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <span className="w-10 h-[1px] bg-primary" />
                <span className="text-primary text-[9px] uppercase tracking-[0.6em] font-extrabold px-3 py-1.5 bg-white/60 backdrop-blur-md rounded-full border border-primary/20 shadow-sm">
                  Global Link No. 04
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-serif text-black leading-[0.9] tracking-tighter">
                Lets <br />
                <span className="text-primary">Connect</span>
              </h1>
              <p className="text-base md:text-lg text-neutral-600 font-sans font-medium max-w-sm leading-relaxed">
                Whether seeking professional training consultation or elite gear support, your journey into the collective starts here.
              </p>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5, duration: 1 }}
               className="flex flex-wrap gap-8"
            >
              <div className="space-y-0.5">
                <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Response Rate</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-serif font-black text-black">98%</span>
                  <span className="text-[9px] font-bold text-primary">Live</span>
                </div>
              </div>
              <div className="space-y-0.5">
                <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Satisfaction</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-serif font-black text-black">Elite</span>
                  <span className="text-[9px] font-bold text-primary">Grade</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive Contact "Deck" */}
          <div className="lg:col-span-12 xl:col-span-5 relative">
            <div className="space-y-3">
              {contactPoints.map((point, idx) => (
                <motion.div
                  key={point.label}
                  initial={{ opacity: 0, scale: 0.9, x: 30 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ delay: 0.6 + (idx * 0.1), duration: 0.8 }}
                  className="group relative bg-white/80 backdrop-blur-xl p-5 md:p-6 rounded-[1.5rem] border border-white shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-2xl hover:border-primary/20 transition-all duration-500 hover:-translate-x-1.5"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center transition-transform duration-500 group-hover:rotate-6 shadow-lg">
                        <point.icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="space-y-0 text-left">
                        <p className="text-[8px] font-black uppercase tracking-widest text-primary opacity-80">{point.label}</p>
                        <h3 className="text-sm md:text-base font-bold font-serif text-black">{point.value}</h3>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-neutral-100 text-[7px] font-black uppercase tracking-widest text-neutral-500">
                      {point.tag}
                    </span>
                  </div>
                  
                  {/* Hover visual */}
                  <div className="absolute bottom-2.5 right-5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-primary">
                    Link <ArrowRight className="w-2.5 h-2.5" />
                  </div>
                </motion.div>
              ))}

              {/* Action Button */}
              <motion.button
                onClick={scrollToForm}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="w-full bg-black text-white py-5 rounded-[1.5rem] text-[9px] font-black uppercase tracking-[0.4em] hover:bg-primary transition-all duration-500 shadow-xl relative overflow-hidden group"
              >
                <span className="relative z-10">Send Transmission</span>
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </motion.button>
            </div>

            {/* Decorative structural line */}
            <div className="absolute -top-6 -right-6 w-24 h-24 border-r border-t border-primary/20 rounded-tr-[2rem] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Dynamic Scroll Progress */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer"
        onClick={scrollToForm}
      >
        <div className="w-[1px] h-12 bg-gradient-to-t from-primary to-transparent" />
        <span className="text-[8px] font-black uppercase tracking-[0.5em] text-neutral-400 vertical-text py-2">Transmit</span>
      </motion.div>
    </section>
  );
}
