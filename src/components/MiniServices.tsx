"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ClipboardCheck,
  Dog,
  Zap,
  Users,
  Map,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

const services = [
  {
    title: "Meet & Greet",
    price: "$60",
    description: "Initial consultation for reactive dogs at home or a mutual location.",
    icon: ClipboardCheck,
    color: "bg-primary text-secondary"
  },
  {
    title: "Skill Up Session",
    price: "$60",
    description: "1-on-1 training combined with pack walking for skill advancement.",
    icon: Zap,
    color: "bg-primary text-secondary"
  },
  {
    title: "Adventure Walk",
    price: "$45",
    description: "2-hour adventure walk. Includes convenient pick-up and drop-off.",
    icon: Map,
    color: "bg-primary text-secondary"
  },
  {
    title: "Joint Training",
    price: "$140",
    description: "Deep-dive 1-on-1 session with you and your dog. Includes written report.",
    icon: Users,
    color: "bg-primary text-secondary"
  },
  {
    title: "Solo Training",
    price: "$80",
    description: "Targeted 1-on-1 focused training session exclusively with your dog.",
    icon: Dog,
    color: "bg-primary text-secondary"
  }
];

export default function MiniServices() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.03, 0.08, 0.03]);

  return (
    <section id="services-preview" ref={containerRef} className="py-20 md:py-24 bg-[#f8fafc] relative overflow-hidden">
      {/* Background Atmosphere - Enhanced with decorative text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px]" />
        
        {/* Decorative Background Text */}
        <motion.div
          style={{ y: bgY, opacity: 0.12 }}
          className="absolute top-1/2 left-[-10%] w-full h-full pointer-events-none select-none -translate-y-1/2"
        >
          <span className="text-[30vw] font-serif font-black leading-none text-transparent"
            style={{ WebkitTextStroke: '6px rgba(10, 31, 64, 0.8)' }}>
            GUIDE
          </span>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-16 md:mb-24">
          <div className="lg:w-[45%] space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[9px] font-sans font-bold uppercase tracking-widest">
                Our Programs
              </div>
              {/* Expanded Heading - 4-7 words */}
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
            Professional <br />
            <span className="text-primary">Dog Training.</span>
          </h2>
            </div>

            <p className="text-neutral-600 font-sans font-medium text-lg leading-relaxed max-w-xl">
              Certified training designed to foster deep connections and reliable behavior.
              We empower you to lead with confidence and care.
            </p>

            <div className="pt-4">
              <Button className="bg-black text-white hover:bg-primary px-8 py-6 rounded-full font-bold text-xs tracking-widest uppercase transition-all duration-500 shadow-xl group">
                Full Pricing <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-[55%] relative aspect-[16/10] w-full group"
          >
            {/* Enhanced Distorted Border Image Portal */}
            <div className="absolute -inset-6 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="w-full h-full overflow-hidden [border-radius:60%_40%_30%_20%/60%_30%_70%_20%] shadow-[0_45px_100px_-20px_rgba(0,0,0,0.3)] border-[12px] border-white transition-all duration-1000 group-hover:rounded-[30%_70%_70%_30%/30%_30%_70%_70%] pointer-events-none">
              <img
                src="/pack3.jpg"
                alt="Pack Excellence"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Services Row - Redesigned Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative h-full"
            >
              {/* Tilted Background Layer - Refined */}
              <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] rotate-0 group-hover:rotate-6 group-hover:scale-105 transition-all duration-500 -z-10 opacity-0 group-hover:opacity-100 border border-primary/10" />

              <div className="relative bg-white p-8 rounded-[2.5rem] border border-neutral-300 transition-all duration-500 flex flex-col items-center text-center shadow-sm group-hover:shadow-2xl h-full group-hover:-translate-y-3">
                <div className="mb-6 relative">
                  <div className={`w-14 h-14 rounded-2xl bg-primary/5 shadow-inner border border-primary/10 flex items-center justify-center text-primary transition-all duration-500 group-hover:scale-110 group-hover:rotate-12`}>
                    <service.icon size={26} />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-black mb-2 font-serif group-hover:text-primary transition-colors leading-tight">
                  {service.title}
                </h3>
                <div className="text-2xl font-black text-primary mb-4 font-serif">{service.price}</div>
                <p className="text-neutral-500 text-xs leading-relaxed font-medium mb-6">
                  {service.description}
                </p>

                <div className="mt-auto pt-4 text-primary opacity-30 group-hover:opacity-100 transition-all duration-500 group-hover:scale-125">
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
