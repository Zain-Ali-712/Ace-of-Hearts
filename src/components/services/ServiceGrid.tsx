"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Dog, Zap, Sparkles, MapPin, ArrowRight, Check, Plus, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const services = [
   {
      id: "01",
      title: "Reactive Consultation",
      price: "$60",
      category: "Assessment",
      description: "Crucial first step for dogs displaying reactivity. Full behavioral audit conducted to establish a safe path forward.",
      details: ["Home Visit", "Behavior Audit", "Safety Brief"],
      image: "/dog7.jpg",
      icon: Shield
   },
   {
      id: "02",
      title: "Pack Adventure Hike",
      price: "$45",
      category: "Socialization",
      description: "A comprehensive 2-hour socialization journey. Structured group exposure with pick-up/drop-off.",
      details: ["2hr Session", "GPS Tracked", "Pick-up"],
      image: "/pack1.jpg",
      icon: Dog
   },
   {
      id: "03",
      title: "1-on-1 Training Intensive",
      price: "$140",
      category: "Mastery",
      description: "Deep-dive session for specific training issues. Hands-on coaching for long-term mastery.",
      details: ["Owner Focused", "Written Report", "Homework"],
      image: "/dog3.jpg",
      icon: Zap
   },
   {
      id: "04",
      title: "Professional Handling",
      price: "$80",
      category: "Advanced",
      description: "Expert-led training session directly with your dog. Focusing on high-drive management.",
      details: ["1-on-1 Dog", "Recall Work", "High-Drive"],
      image: "/dog2.jpg",
      icon: Sparkles
   },
   {
      id: "05",
      title: "Pack Walk Up-Skill",
      price: "$60",
      category: "Bridging",
      description: "Essential bridging session for potential pack members. Refining group social skills.",
      details: ["Assessment", "Etiquette", "Exposure"],
      image: "/pack2.jpg",
      icon: MapPin
   }
];

export default function ServiceGrid() {
   const [selectedId, setSelectedId] = useState("01");
   const activeService = services.find(s => s.id === selectedId) || services[0];

   return (
      <section id="our-services" className="relative py-12 bg-[#f8fafc] overflow-hidden">
         {/* Background Atmosphere */}
         <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-[10%] left-1/2 -translate-x-1/2 opacity-[0.8] select-none text-center">
               <span className="text-[30vw] font-serif font-black leading-none text-blue-100/40 uppercase whitespace-nowrap"
                  style={{ WebkitTextStroke: '2px rgba(10, 31, 64, 0.05)' }}>
                  EXPERTISE
               </span>
            </div>
         </div>

         <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

            {/* Tight Header - Standard Heading Design */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 border-b border-neutral-200 pb-8">
               <div className="space-y-4 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[9px] font-sans font-bold uppercase tracking-widest">
                     Service Archive
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
                     Our Professional <br />
                     <span className="text-primary">Program Collective.</span>
                  </h2>
               </div>
               <div className="hidden lg:block w-32 h-[1px] bg-primary/20" />
            </div>

            {/* Compact Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

               {/* Main Display: Compact Card */}
               <div className="lg:col-span-12 xl:col-span-7">
                  <AnimatePresence mode="wait">
                     <motion.div
                        key={activeService.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.4 }}
                        className="group relative h-full bg-white rounded-[2.5rem] border border-neutral-200 overflow-hidden shadow-xl flex flex-col p-8 lg:p-10"
                     >
                        {/* Top Content Row - Smaller Typography */}
                        <div className="space-y-6 flex-grow">
                           <div className="flex justify-between items-start gap-4">
                              <div className="space-y-1">
                                 <p className="text-[8px] font-bold text-primary tracking-[0.4em] uppercase">Selection No. {activeService.id}</p>
                                 <h3 className="text-xl md:text-2xl font-bold font-serif text-black leading-tight">
                                    {activeService.title}
                                 </h3>
                              </div>
                              <div className="text-right">
                                 <p className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Session Rate</p>
                                 <p className="text-2xl font-bold font-serif text-black">{activeService.price}</p>
                              </div>
                           </div>

                           <div className="flex flex-col sm:flex-row gap-6 items-start">
                              <div className="flex-1 space-y-4">
                                 <p className="text-xs text-neutral-500 font-sans font-medium leading-relaxed max-w-sm">
                                    {activeService.description}
                                 </p>
                                 <div className="flex flex-wrap gap-2 pt-1">
                                    {activeService.details.map((d, i) => (
                                       <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 bg-neutral-50 rounded-lg border border-neutral-100">
                                          <Check size={8} className="text-primary" strokeWidth={5} />
                                          <span className="text-[8px] font-bold uppercase tracking-widest text-neutral-600">{d}</span>
                                       </div>
                                    ))}
                                 </div>
                              </div>
                              <div className="shrink-0 w-full sm:w-auto">
                                 <Button
                                    onClick={() => window.location.href = "/contact"}
                                    className="w-full sm:w-auto bg-black text-white hover:bg-primary px-8 py-6 rounded-full font-bold text-xs tracking-widest uppercase transition-all duration-500 shadow-xl group/btn"
                                 >
                                    Book Now <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                                 </Button>
                              </div>
                           </div>
                        </div>

                        {/* Compact Visual Below */}
                        <div className="relative h-[240px] md:h-[280px] w-full mt-8">
                           <div className="relative w-full h-full overflow-hidden [border-radius:1.5rem_4rem_2rem_5rem/4rem_2rem_5rem_3rem] shadow-lg border-2 border-neutral-50 transition-all duration-700 group-hover:scale-[1.01]">
                              <Image
                                 src={activeService.image}
                                 fill
                                 className="object-cover"
                                 alt={activeService.title}
                              />
                              <div className="absolute inset-0 bg-blue-900/5 mix-blend-overlay" />

                              <div className="absolute bottom-6 right-6">
                                 <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                                    <Star size={18} />
                                 </div>
                              </div>
                           </div>
                        </div>
                     </motion.div>
                  </AnimatePresence>
               </div>

               {/* Selector List: Expanded to show price */}
               <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-2.5">
                  {services.map((service) => (
                     <motion.button
                        key={service.id}
                        onClick={() => setSelectedId(service.id)}
                        whileHover={{ x: 6 }}
                        className={`group relative p-4 rounded-[2rem] border transition-all duration-300 flex items-center gap-4 text-left ${selectedId === service.id
                              ? "bg-[#0a1f40] border-[#0a1f40] shadow-xl translate-x-3"
                              : "bg-white border-neutral-200 hover:border-primary/50 shadow-sm"
                           }`}
                     >
                        <div className={`w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 relative border ${selectedId === service.id ? "border-white/10" : "border-primary/5"
                           }`}>
                           <Image
                              src={service.image}
                              fill
                              className="object-cover"
                              alt={service.title}
                           />
                        </div>
                        <div className="flex-grow space-y-0.5">
                           <div className="flex justify-between items-center pr-2">
                              <p className={`text-[7px] font-bold uppercase tracking-widest ${selectedId === service.id ? "text-primary/70" : "text-primary/60"
                                 }`}>Archive No. {service.id}</p>
                              <p className={`text-[10px] font-bold font-serif ${selectedId === service.id ? "text-primary" : "text-black/60"
                                 }`}>{service.price}</p>
                           </div>
                           <p className={`text-base font-bold font-serif leading-tight ${selectedId === service.id ? "text-white" : "text-black group-hover:text-primary transition-colors"
                              }`}>
                              {service.title}
                           </p>
                        </div>

                        {selectedId === service.id && (
                           <div className="ml-auto pr-2">
                              <Plus size={14} className="text-primary animate-pulse" />
                           </div>
                        )}
                     </motion.button>
                  ))}
               </div>

            </div>
         </div>
      </section>
   );
}
