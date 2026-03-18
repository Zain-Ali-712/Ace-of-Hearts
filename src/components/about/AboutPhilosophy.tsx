"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { UserCheck, Star, Sparkles, CheckCircle2 } from "lucide-react";

export default function AboutPhilosophy() {
  const pillars = [
    {
      title: "Understanding Behaviour",
      desc: "Addressing the root cause behind actions through empathy and observation.",
      icon: Sparkles
    },
    {
      title: "Positive Reinforcement",
      desc: "Science-based training that fosters confidence and lasting bonds.",
      icon: Star
    },
    {
      title: "Clear Communication",
      desc: "Bridging the language gap between humans and their canine partners.",
      icon: UserCheck
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background Atmosphere - Decorative "GUIDE" Text (Identical to Home) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1] select-none">
          <span className="text-[25vw] font-serif font-black leading-none text-transparent uppercase"
            style={{ WebkitTextStroke: '5px rgba(10, 31, 64, 0.8)' }}>
            GUIDE
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Left Side: Overlapping Randomized Image Stack (Community Style) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 w-full relative min-h-[500px] md:min-h-[600px] lg:min-h-[700px]"
          >
            {/* Image 1: Top Right-ish */}
            <div className="absolute -top-20 right-4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 z-10 group">
              <div className="absolute -inset-4 bg-primary/5 rounded-full blur-[60px] -z-10 animate-pulse" />
              <div className="relative w-full h-full overflow-hidden [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl border-[10px] border-white transition-all duration-1000 group-hover:rounded-3xl hover:scale-105">
                <Image
                  src="/pack-girl1.jpg"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  alt="Professional training"
                />
              </div>
            </div>

            {/* Image 2: Middle Left-ish / Overlapping */}
            <div className="absolute top-1/4 left-0 w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 z-20 group">
              <div className="relative w-full h-full overflow-hidden [border-radius:40%_60%_70%_30%/30%_70%_40%_60%] shadow-2xl border-[8px] border-white transition-all duration-1000 group-hover:rounded-3xl hover:scale-105 hover:-rotate-3">
                <Image
                  src="/pack-girl2.jpg"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  alt="Bonding session"
                />
              </div>
            </div>

            {/* Image 3: Bottom Right-ish / Overlapping */}
            <div className="absolute bottom-0 right-10 w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 z-30 group">
              <div className="relative w-full h-full overflow-hidden [border-radius:70%_30%_50%_50%/50%_50%_70%_30%] shadow-2xl border-[8px] border-white transition-all duration-1000 group-hover:rounded-3xl hover:scale-105 hover:rotate-3">
                <Image
                  src="/pack-girl3.jpg"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  alt="Pack training"
                />
              </div>
            </div>

            {/* Floating Badge Integration */}
            <div className="absolute top-1/2 left-[-20px] bg-primary text-white p-6 rounded-[2.5rem] shadow-2xl z-40 hidden md:block -translate-y-1/2">
              <div className="text-3xl font-bold font-serif leading-none italic select-none">10+</div>
              <div className="text-[10px] uppercase tracking-widest font-bold mt-1 opacity-80">Years Exp.</div>
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex-1 space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/5 text-primary text-[10px] font-sans font-bold uppercase tracking-[0.2em] border border-primary/10">
                <Sparkles className="w-3.5 h-3.5" />
                Our Philosophy
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight tracking-tight">
                Expert <br />
                <span className="text-primary">Pack Leadership.</span>
              </h2>
              <p className="text-lg text-neutral-500 leading-relaxed font-sans font-medium max-w-xl">
                True leadership is built on trust, not force. We focus on building
                confidence through science-backed training and consistent communication
                that resonates with your dog's natural instincts.
              </p>
            </div>

            <div className="space-y-6">
              {pillars.map((pillar, i) => (
                <div key={i} className="flex gap-8 group items-start">
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-white shadow-lg border border-neutral-100 flex items-center justify-center text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:rotate-6 group-hover:scale-110">
                    <pillar.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div className="space-y-2 pt-1">
                    <h3 className="text-xl font-bold text-black font-serif tracking-tight">{pillar.title}</h3>
                    <p className="text-neutral-500 leading-relaxed text-base max-w-sm">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="bg-primary/70 p-8 rounded-[2.5rem] border border-neutral-100 flex items-center gap-8 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl transition-shadow duration-500">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary shrink-0">
                  <CheckCircle2 size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="font-bold text-black font-serif text-lg leading-tight">Fully Insured & Certified</div>
                  <div className="text-white text-[10px] uppercase tracking-[0.3em] font-bold mt-1.5">IAABC Professional Member</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
