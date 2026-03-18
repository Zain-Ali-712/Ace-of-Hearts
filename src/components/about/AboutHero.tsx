"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Heart, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutHero() {
  const scrollToStory = () => {
    const element = document.getElementById("acey-story");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90svh] flex items-center overflow-hidden bg-white">
      {/* Background Image - Precise Homepage Hero Parity */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0">
          <Image
            src="/pack-girl3.jpg"
            alt="Ace of Hearts Training"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        {/* White Directional Fade - Strategic for text visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent w-full md:w-[65%] lg:w-[55%] z-10" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-20 w-full pt-32 md:pt-40">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-sans font-bold uppercase tracking-[0.3em] mb-6">
              Certified Dog Specialist
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black leading-[0.95] mb-8 font-serif tracking-tighter">
              Meet the Heart <br />
              <span className="text-primary">of the Pack.</span>
            </h1>

            <p className="text-base md:text-lg text-neutral-600 mb-10 max-w-md leading-relaxed font-sans font-medium">
              Qualified trainer for dogs of all ages, breeds and behaviour problems,
              here to help you all the way!
            </p>

            <div className="flex flex-wrap gap-4 items-center mb-10">
              <Button
                size="lg"
                onClick={scrollToStory}
                className="group h-12 px-8 bg-[#3b537f] hover:bg-black text-white rounded-full text-xs uppercase font-sans font-bold tracking-[0.2em] transition-all duration-300 shadow-xl"
              >
                Read Our Story
                <motion.span
                  className="ml-2"
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </Button>
            </div>

            {/* Repositioned Stats - Identical to Home Hero */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-neutral-100 mb-8">
              {[
                { icon: ShieldCheck, label: "Safety First" },
                { icon: Heart, label: "Behavioral" },
                { icon: Award, label: "Professional" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-neutral-100 text-primary transition-transform hover:scale-110">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-black group">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Side Decoration */}
      <div className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 h-40 w-px bg-neutral-100 z-20" />
    </section>
  );
}
