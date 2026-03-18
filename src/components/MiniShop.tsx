"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Plus, Star, ShoppingBag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

const products = [
  {
    id: "01",
    name: "Tactical Command Collar",
    category: "Professional / Gear",
    price: "$55",
    image: "/tactical-collar.png",
    description: "Military-grade durability for the most demanding environments.",
    featured: true
  },
  {
    id: "02",
    name: "Professional Slip Lead",
    category: "Training / Leather",
    price: "$35",
    image: "/slip-lead.png",
    description: "Premium handcrafted leather for seamless communication.",
    featured: true
  },
  {
    id: "03",
    name: "Bungee Training Leash",
    category: "Active / Hybrid",
    price: "$45",
    image: "/training-leash.png",
    description: "Shock-absorbing tech for high-energy training sessions.",
    featured: false
  },
  {
    id: "04",
    name: "Premium Reward Ball",
    category: "Interaction / Play",
    price: "$25",
    image: "/reward-ball.png",
    description: "Textured grip and high-visibility rope for elite engagement.",
    featured: false
  }
];

export default function MiniShop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  // Increased opacity for better visibility
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.08, 0.15, 0.08]);

  return (
    <section
      ref={containerRef}
      id="shop-preview"
      className="py-20 md:py-24 bg-[#f1f5f9] relative overflow-hidden"
    >
      {/* Dynamic Background Elements - Optimized Visibility */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(circle, #0a1f40 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />

        {/* Large Decorative Text - Enhanced Visibility */}
        <motion.div
          style={{ y: bgY, opacity: 0.1 }}
          className="absolute top-1/2 left-[-5%] w-full h-full pointer-events-none select-none -translate-y-1/2"
        >
          <span className="text-[35vw] font-serif font-black leading-none text-transparent"
            style={{ WebkitTextStroke: '6px rgba(10, 31, 64, 0.8)' }}>
            EQUIP
          </span>
        </motion.div>

        {/* Structural Accents */}
        <div className="absolute top-0 left-12 h-full w-[1px] bg-neutral-200/50 hidden md:block" />
        <div className="absolute top-0 right-12 h-full w-[1px] bg-neutral-200/50 hidden md:block" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">

        {/* Dynamic Header - Expanded heading */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-12 md:mb-16">
          <div className="space-y-6 relative">
            <div className="flex items-center gap-4">
              <span className="text-primary text-[10px] uppercase tracking-[0.6em] font-extrabold px-3 py-1 bg-primary/10 rounded-full">Archive No. 01</span>
            </div>
            {/* Expanded Heading - 4-7 words */}
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-black leading-tight max-w-2xl">
              Elite Equipment for the <br />
              <span className="text-primary text-2xl md:text-4xl">Modern Canine Collective.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 max-w-sm">
            <div className="flex gap-2">
              <Star className="text-primary" size={12} fill="currentColor" />
              <Star className="text-primary" size={12} fill="currentColor" />
              <Star className="text-primary" size={12} fill="currentColor" />
            </div>
            <p className="text-neutral-600 text-sm md:text-base font-sans leading-relaxed">
              Curating the world's most robust training equipment for those who refuse to compromise on quality and safety.
            </p>
            <Button
              onClick={() => window.location.href = "/shop"}
              className="bg-black text-white hover:bg-primary px-8 py-5 rounded-full font-bold text-[10px] tracking-widest uppercase transition-all duration-500 group h-auto shadow-xl"
            >
              Enter Shop <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
            </Button>
          </div>
        </div>

        {/* Compressed Exotic Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Featured Column - Now with white cards for pop and bolder borders */}
          <div className="lg:col-span-12 xl:col-span-8 space-y-8 flex flex-col">
            {products.slice(0, 2).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="group relative flex-1"
              >
                <div className="relative h-full overflow-hidden rounded-[2.5rem] bg-white border border-neutral-300 transition-all duration-700 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] hover:border-primary/40">
                  <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 z-20 flex flex-col md:flex-row justify-between items-end gap-6 bg-gradient-to-t from-white via-white/95 to-transparent">
                    <div className="space-y-2">
                      <div className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase">Featured Essential</div>
                      <h3 className="text-2xl md:text-3xl font-bold font-serif text-black leading-tight">{product.name}</h3>
                      <p className="text-neutral-600 text-xs md:text-sm max-w-sm hidden md:block">{product.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <div className="text-3xl font-black font-serif text-black">{product.price}</div>
                      <Button size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-2xl px-8 transition-all shadow-lg shadow-primary/20 group-hover:scale-105 active:scale-95">
                        <ShoppingBag className="mr-2 h-4 w-4" /> Add to Vault
                      </Button>
                    </div>
                  </div>

                  {/* Parallax Image placement */}
                  <div className="absolute inset-0 flex items-center justify-end pr-8 md:pr-24 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-3xl rounded-full opacity-60" />
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-[85%] md:h-[110%] object-contain relative z-10 transition-transform duration-1000 group-hover:scale-105 group-hover:-rotate-3 scale-110"
                    />
                  </div>

                  {/* Visual Decorative Lines - Bolder */}
                  <div className="absolute top-8 left-8 flex flex-col items-start gap-2 opacity-50">
                    <div className="w-24 h-[1.5px] bg-primary" />
                    <div className="w-12 h-[1.5px] bg-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Compact Secondary Items - Taller, bolder and higher contrast */}
          <div className="lg:col-span-12 xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-1 gap-6">
            {products.slice(2).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white p-6 rounded-[2.5rem] border border-neutral-300 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 flex flex-col justify-center min-h-[180px]"
              >
                <div className="flex items-center gap-6">
                  <div className="w-28 h-28 bg-primary/[0.03] rounded-3xl p-5 overflow-hidden flex-shrink-0 relative shadow-inner border border-primary/10">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex flex-col gap-2 flex-grow">
                    <span className="text-[10px] text-primary font-extrabold uppercase tracking-widest">{product.category}</span>
                    <h3 className="text-lg md:text-xl font-bold font-serif text-black group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xl font-black font-serif text-black">{product.price}</span>
                      <button className="w-10 h-10 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center shadow-sm">
                        <Plus size={20} />
                      </button>
                    </div>
                  </div>
                </div>
                {/* Small ID Marker - Bolder */}
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-black shadow-lg border-4 border-white">
                  {product.id}
                </div>
              </motion.div>
            ))}

            {/* Added a subtle decorative card to fill space or call to action - Optimized for height */}
            <div className="hidden xl:flex flex-col justify-center items-center p-10 rounded-[2.5rem] border-2 border-dashed border-primary/30 bg-primary/[0.02] text-center space-y-5 shadow-sm flex-1">
              <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center text-primary shadow-inner">
                <Check size={28} />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-black text-primary uppercase tracking-[0.3em]">Quality Guaranteed</p>
                <p className="text-sm text-neutral-600 font-medium">Every piece of gear is tested in real-world conditions for maximum durability.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ultra-compressed Footer with utilitzed space */}
        <div className="mt-16 pt-10 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex gap-12 shrink-0">
            <div className="space-y-1">
              <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">Production</p>
              <p className="text-xs font-bold text-black font-serif">Limited Batch Release</p>
            </div>
            <div className="space-y-1 hidden sm:block">
              <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">Standard</p>
              <p className="text-xs font-bold text-black font-serif">Pro-Tactical Grade</p>
            </div>
          </div>

          <div className="h-[1px] bg-neutral-100 flex-grow hidden md:block" />

          <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.location.href = "/shop"}>
            <span className="text-[10px] uppercase font-extrabold tracking-[0.4em] text-black">Visit Full Archive</span>
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white rotate-45 group-hover:rotate-0 transition-transform duration-500 shadow-lg shadow-primary/20">
              <ArrowRight size={20} />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}