"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, ChevronDown, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { useRef } from "react";

export default function ShopHero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToProducts = () => {
    const element = document.getElementById("product-grid");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#f0f7ff] pt-24">
      {/* Structural Background Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: `linear-gradient(#0a1f40 1px, transparent 1px), linear-gradient(90deg, #0a1f40 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />

        {/* Large Atmospheric Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.08] select-none pointer-events-none">
          <motion.span
            className="text-[40vw] font-serif font-black leading-none text-transparent uppercase whitespace-nowrap"
            style={{ WebkitTextStroke: '4px rgba(10, 31, 64, 1)' }}>
            EQUIPMENT
          </motion.span>
        </div>

        {/* Technical Coordinate Markers */}
        <div className="absolute top-10 left-10 text-[10px] font-mono text-primary/30 uppercase tracking-[0.3em]">
          ACC: 52.5200° N, 13.4050° E <br /> Ref: Vault-01
        </div>
        <div className="absolute bottom-20 right-10 text-[10px] font-mono text-primary/30 uppercase tracking-[0.3em] text-right">
          Batch: 2024.A <br /> Status: Active Vault
        </div>

        {/* Glow accents */}
        <div className="absolute top-1/4 left-1/3 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-white/[0.1] rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="w-12 h-[1px] bg-primary" />
                <span className="text-primary text-[10px] uppercase tracking-[0.6em] font-extrabold px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">
                  Elite Archive No. 01
                </span>
              </div>
              <h1 className="text-6xl md:text-6xl lg:text-7xl font-bold font-serif text-black leading-[0.9] tracking-tighter">
                The Vault of <br />
                <span className="text-primary">Command.</span>
              </h1>
              <p className="text-lg md:text-xl text-neutral-600 font-sans font-medium max-w-xl leading-relaxed">
                Meticulously engineered gear for high-stakes canine performance. Where robust utility meets architectural design.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 items-center">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-black text-xs font-black uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-primary" /> Pro-Grade
                </div>
                <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Reinforced Steel</div>
              </div>
              <div className="w-px h-10 bg-neutral-200 hidden md:block" />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-black text-xs font-black uppercase tracking-widest">
                  <Zap className="w-4 h-4 text-primary" /> Fast Access
                </div>
                <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Magnetic Closure</div>
              </div>
              <div className="w-px h-10 bg-neutral-200 hidden md:block" />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-black text-xs font-black uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-primary" /> Limited
                </div>
                <div className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Batch 2024-01</div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={scrollToProducts}
                className="group flex items-center gap-6"
              >
                <div className="relative w-16 h-16 rounded-full bg-black flex items-center justify-center text-white overflow-hidden transition-all duration-500 group-hover:scale-110 shadow-xl">
                  <ShoppingBag className="w-6 h-6 z-10" />
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="flex flex-col items-start translate-y-1">
                  <span className="text-[10px] uppercase font-black tracking-[0.4em] text-black">Enter Collection</span>
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-neutral-400 group-hover:text-primary transition-colors">Scroll to Discover</span>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Visual Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-square flex items-center justify-center">
              {/* Dynamic Glow and Rings */}
              <div className="absolute inset-0 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute inset-0 border-[0.5px] border-primary/20 rounded-full scale-110 opacity-20" />
              <div className="absolute inset-0 border-[0.5px] border-primary/30 rounded-full scale-90 opacity-40 animate-spin-slow" />

              {/* Hero Image Showcase */}
              <motion.div
                style={{ y: y1 }}
                className="relative z-20 w-[110%] h-[110%] group cursor-crosshair"
              >
                <img
                  src="/shop/01.png"
                  alt="Elite Performance Gear"
                  className="w-full h-full object-contain drop-shadow-[0_50px_100px_rgba(0,0,0,0.15)] transition-transform duration-1000 group-hover:scale-110 group-hover:-rotate-3"
                />

                {/* floating details */}
                <div className="absolute top-[20%] right-0 p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 space-y-1 transition-all duration-500 hover:translate-x-2">
                  <p className="text-[8px] font-black uppercase text-primary tracking-widest">Tactical Grade</p>
                  <p className="text-[10px] font-bold text-black uppercase">Command Collar</p>
                </div>

                <div className="absolute bottom-[20%] left-0 p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 space-y-1 transition-all duration-500 hover:-translate-x-2">
                  <p className="text-[8px] font-black uppercase text-primary tracking-widest">Limited Release</p>
                  <p className="text-[10px] font-bold text-black uppercase">Batch 01.A</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer"
        onClick={scrollToProducts}
      >
        <div className="w-[1px] h-20 bg-gradient-to-t from-primary to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 80] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-400 vertical-text py-4">V-01 Control</span>
      </motion.div>
    </section>
  );
}
