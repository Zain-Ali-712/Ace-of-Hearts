"use client";

import { motion } from "framer-motion";
import { Search, Map, GraduationCap, Trophy, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

export default function ServiceProcess() {
  const steps = [
    {
      icon: Search,
      title: "Consultation",
      tag: "01",
      desc: "Behavioral audit and assessment to define the blueprint.",
      accent: "Audit"
    },
    {
      icon: Map,
      title: "Strategy",
      tag: "02",
      desc: "Structured roadmap prioritization of safety and skills.",
      accent: "Roadmap"
    },
    {
      icon: GraduationCap,
      title: "Training",
      tag: "03",
      desc: "Execution of science-backed methodology in sessions.",
      accent: "Active"
    },
    {
      icon: Trophy,
      title: "Mastery",
      tag: "04",
      desc: "Sustained growth and lifetime connection achievement.",
      accent: "Success"
    }
  ];

  return (
    <section className="relative py-24 bg-[#f0f7ff] border-t border-neutral-100 overflow-hidden">
      {/* Enhanced Background Atmosphere - High Opacity Text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.85] select-none">
          <span className="text-[30vw] font-serif font-black leading-none text-neutral-200/40 uppercase whitespace-nowrap"
            style={{ WebkitTextStroke: '3px rgba(10, 31, 64, 0.08)' }}>
            PROCESS
          </span>
        </div>

        {/* Intricate Pattern (Shop Inspired) */}
        <div className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: `radial-gradient(circle, #3b537f 2px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Glow Accents */}
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-primary/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Design Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <div className="space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.5em] border border-primary/20 shadow-sm">
              <Sparkles className="w-3 h-3" /> EXCELLENCE FRAMEWORK
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-black font-serif text-black leading-none tracking-tighter">
              The Proven <br />
              <span className="text-primary">Heart Methodology.</span>
            </h2>
          </div>
          <div className="hidden lg:block">
            <div className="flex gap-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`w-3 h-3 rounded-full ${i === 1 ? 'bg-primary shadow-[0_0_15px_rgba(59,83,127,0.5)]' : 'bg-neutral-200'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Improved Card Grid with Higher Contrast */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: "backOut" }}
              className="group relative bg-white p-8 rounded-[3rem] border-2 border-transparent hover:border-primary/40 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 min-h-[320px] shadow-sm flex flex-col"
            >
              <div className="space-y-8 relative z-10 flex-grow">
                {/* Parallel Header */}
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 rounded-2xl bg-primary shadow-xl shadow-primary/20 text-white flex items-center justify-center transition-all duration-700 group-hover:rotate-12 group-hover:scale-110">
                    <step.icon size={26} />
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black tracking-widest text-primary uppercase">No. {step.tag}</p>
                    <div className="h-[2px] w-10 bg-primary/20 mt-1 ml-auto" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-primary/60 bg-primary/5 px-2.5 py-1 rounded-lg">
                    <ShieldCheck size={10} /> {step.accent}
                  </div>
                  <h3 className="text-2xl font-bold font-serif text-black leading-tight group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-500 font-sans font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="pt-6 border-t border-neutral-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-[8px] font-black uppercase tracking-widest text-primary">Execute Stage</span>
                <ArrowRight size={14} className="text-primary" />
              </div>

              {/* Tilted Surface Layer */}
              <div className="absolute inset-0 bg-primary/[0.02] opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10 group-hover:scale-105" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
