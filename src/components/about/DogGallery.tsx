"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Heart, Sparkles } from "lucide-react";
import { useRef } from "react";

const dogImages = [
  { src: "/dog1.jpg", distortion: "rounded-[60%_40%_30%_70%/60%_30%_70%_40%]", rotate: -2 },
  { src: "/dog2.jpg", distortion: "rounded-[40%_60%_70%_30%/40%_70%_30%_60%]", rotate: 3 },
  { src: "/dog3.jpg", distortion: "rounded-[30%_70%_60%_40%/70%_30%_40%_60%]", rotate: -3 },
  { src: "/dog4.jpg", distortion: "rounded-[70%_30%_40%_60%/30%_70%_60%_40%]", rotate: 2 },
  { src: "/dog5.jpg", distortion: "rounded-[60%_40%_70%_30%/40%_60%_30%_70%]", rotate: -2 },
  { src: "/dog6.jpg", distortion: "rounded-[30%_70%_30%_70%/70%_40%_60%_30%]", rotate: 4 },
  { src: "/dog7.jpg", distortion: "rounded-[70%_30%_70%_30%/30%_70%_30%_70%]", rotate: -3 },
  { src: "/dog8.jpg", distortion: "rounded-[40%_60%_40%_60%/60%_40%_60%_40%]", rotate: 2 },
  { src: "/dog10.jpg", distortion: "rounded-[50%_50%_70%_30%/30%_70%_50%_50%]", rotate: -4 },
  { src: "/dog11.jpg", distortion: "rounded-[30%_70%_50%_50%/50%_50%_70%_30%]", rotate: 3 },
  { src: "/fav2.jpg", distortion: "rounded-[30%_70%_50%_50%/50%_50%_70%_30%]", rotate: 3 },
  { src: "/com-3.jpg", distortion: "rounded-[30%_70%_50%_50%/50%_50%_70%_30%]", rotate: 3 }

];

export default function DogGallery() {
  const scrollRef = useRef(null);

  return (
    <section ref={scrollRef} className="py-24 md:py-32 bg-[#f1f5f9] overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Header Block with Premium Layout */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
          <div className="max-w-2xl space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white shadow-sm text-primary text-[10px] font-black uppercase tracking-[0.4em] border border-neutral-100"
            >
              <Heart className="w-4 h-4" fill="currentColor" />
              The Extended Family
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-[0.9] tracking-tighter">
              A Living Portrait of <br />
              <span className="text-primary">Our Journey.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-lg text-neutral-500 font-sans font-medium leading-relaxed">
              Every companion that joins our collective brings a unique energy to the pack. We celebrate every milestone, every break-through, and every tail-wag.
            </p>
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px]">
              <Sparkles size={14} /> Join the Collective
            </div>
          </div>
        </div>

        {/* Improved Distorted Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
          {dogImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="relative break-inside-avoid group"
            >
              <div
                className={`relative overflow-hidden ${img.distortion} bg-white p-3 shadow-xl shadow-black/5 transition-all duration-700 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] group-hover:scale-[1.03]`}
                style={{ rotate: `${img.rotate}deg` }}
              >
                <div className={`relative overflow-hidden ${img.distortion} aspect-[4/5] bg-neutral-100`}>
                  <Image
                    src={img.src}
                    alt="Ace of Hearts Pack Member"
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-2"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Heart className="text-white w-10 h-10 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Floating ID Tag */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <div className="bg-black text-white text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                  MBR_{idx + 10}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integrated Social Proof */}
        <div className="mt-12 pt-8 border-t border-neutral-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-2xl font-serif font-bold text-black">Trusted by the local pack.</h3>
              <p className="text-[10px] uppercase font-bold tracking-[0.5em] text-neutral-400">Over 50+ families entrust their journeys to us</p>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex -space-x-4">
                {dogImages.slice(0, 5).map((img, i) => (
                  <div key={i} className="w-14 h-14 rounded-full border-4 border-[#f1f5f9] overflow-hidden shadow-lg bg-white relative">
                    <Image src={img.src} alt="Client" fill className="object-cover" />
                  </div>
                ))}
                <div className="w-14 h-14 rounded-full border-4 border-[#f1f5f9] bg-primary flex items-center justify-center text-white text-[10px] font-black shadow-lg relative z-10">
                  +52
                </div>
              </div>
              <div className="h-10 w-[1px] bg-neutral-200 hidden md:block" />
              <button className="text-[10px] font-black uppercase tracking-[0.4em] text-primary hover:text-black transition-colors flex items-center gap-2">
                View Case Studies <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
