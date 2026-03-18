"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Plus, Star, Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "01",
    name: "Tactical Command Collar",
    category: "Professional / Gear",
    price: "$55",
    image: "/shop/01.png",
    description: "Military-grade durability for the most demanding high-stakes environments."
  },
  {
    id: "02",
    name: "Professional Slip Lead",
    category: "Training / Leather",
    price: "$35",
    image: "/shop/02.png",
    description: "Premium handcrafted leather for seamless and silent communication."
  },
  {
    id: "03",
    name: "Bungee Training Leash",
    category: "Active / Hybrid",
    price: "$45",
    image: "/shop/03.png",
    description: "Shock-absorbing tech for high-energy sessions and safe corrections."
  },
  {
    id: "04",
    name: "Premium Reward Ball",
    category: "Interaction / Play",
    price: "$25",
    image: "/shop/04.png",
    description: "Textured grip and high-visibility rope for elite engagement and drive."
  },
  {
    id: "05",
    name: "15m Heavy-Duty Long Line",
    category: "Recall / Distance",
    price: "$40",
    image: "/shop/05.png",
    description: "Essential tool for reliable recall training and open-field control."
  },
  {
    id: "06",
    name: "Elite Treat Pouch Pro",
    category: "Field / Utility",
    price: "$30",
    image: "/shop/06.png",
    description: "Magnetic closure with reinforced quick-access shell for instant rewards."
  },
  {
    id: "07",
    name: "Ergonomic Agility Harness",
    category: "Professional / Gear",
    price: "$50",
    image: "/shop/07.png",
    description: "Y-frame design for unrestricted shoulder movement and peak performance."
  },
  {
    id: "08",
    name: "Precision Training Whistle",
    category: "Communication",
    price: "$15",
    image: "/shop/08.png",
    description: "Adjustable high-frequency silver-plated core for crystal-clear signals."
  },
  {
    id: "09",
    name: "Reflective Field Vest",
    category: "Safety / Field",
    price: "$38",
    image: "/shop/09.png",
    description: "Integrated reflective strips on pro-grade navy fabric for night visibility."
  },
  {
    id: "10",
    name: "Durable Cotton Tug",
    category: "Interaction / Play",
    price: "$22",
    image: "/shop/10.png",
    description: "Double-handled high-denier cotton for intense reward-based training."
  },
  {
    id: "11",
    name: "Training Clicker Pro",
    category: "Communication",
    price: "$12",
    image: "/shop/11.png",
    description: "Ergonomic high-impact design for precise and instant positive reinforcement."
  }
];

export default function ProductGrid() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Gear", "Leashes", "Field", "Toys"];
  
  const bigProducts = isExpanded ? products.slice(0, 4) : products.slice(0, 3);
  const miniProducts = isExpanded ? products.slice(4, 11) : products.slice(3, 7);

  return (
    <section id="product-grid" className="py-24 bg-[#f1f5f9] relative overflow-hidden">
      {/* Dynamic Background (Exact Homepage Parity) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(circle, #0a1f40 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 opacity-[0.1] select-none">
          <span className="text-[30vw] font-serif font-black leading-none text-transparent"
            style={{ WebkitTextStroke: '6px rgba(10, 31, 64, 0.8)' }}>
            EQUIP
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Dynamic Header (Exact Homepage Parity) */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-16 border-b border-neutral-200 pb-16">
          <div className="space-y-6 relative">
            <div className="flex items-center gap-4">
              <span className="text-primary text-[10px] uppercase tracking-[0.6em] font-extrabold px-3 py-1 bg-primary/10 rounded-full">Archive No. 01</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-black leading-tight max-w-2xl">
              Elite Equipment for the <br />
              <span className="text-primary">Modern Canine Collective.</span>
            </h2>
            <p className="text-neutral-600 text-sm md:text-base font-sans leading-relaxed max-w-xl">
              Curating the world's most robust training equipment for those who refuse to compromise on quality and safety.
            </p>
          </div>

          {/* New Category Grid Layout (User request) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full md:w-auto">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`px-6 py-4 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all duration-500 shadow-sm whitespace-nowrap ${
                  filter === cat 
                    ? "bg-black text-white border-black" 
                    : "bg-white text-neutral-400 border-neutral-200 hover:text-black hover:border-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Staggered Grid showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Featured Column (Big Cards) */}
          <div className="lg:col-span-12 xl:col-span-7 space-y-8 flex flex-col">
            <AnimatePresence mode="popLayout">
              {bigProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className="group relative flex-1"
                >
                  <div className="relative h-full overflow-hidden rounded-[2.5rem] bg-white border border-neutral-300 transition-all duration-700 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] hover:border-primary/40 min-h-[360px]">
                    <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 z-20 flex flex-col md:flex-row justify-between items-end gap-10 bg-gradient-to-t from-white via-white/95 to-transparent">
                      <div className="space-y-2">
                        <div className="text-[10px] font-bold text-primary tracking-[0.4em] uppercase">Featured Essential</div>
                        <h3 className="text-2xl md:text-4xl font-bold font-serif text-black leading-tight tracking-tighter">{product.name}</h3>
                        <p className="text-neutral-600 text-xs md:text-sm max-w-sm hidden md:block leading-relaxed">{product.description}</p>
                      </div>
                      <div className="flex flex-col items-end gap-3 shrink-0">
                        <div className="text-3xl md:text-4xl font-black font-serif text-black">{product.price}</div>
                        <Button size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-2xl px-8 py-5 h-auto text-[10px] font-bold uppercase tracking-widest transition-all shadow-xl shadow-primary/20 group-hover:scale-105 active:scale-95">
                          <ShoppingBag className="mr-2 h-4 w-4" /> Add to Vault
                        </Button>
                      </div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-end pr-10 md:pr-24 overflow-hidden pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/10 blur-3xl rounded-full opacity-60" />
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-[80%] md:h-[105%] object-contain relative z-10 transition-transform duration-1000 group-hover:scale-105 group-hover:-rotate-2 scale-110 drop-shadow-[0_25px_50px_rgba(0,0,0,0.15)]"
                      />
                    </div>

                    <div className="absolute top-8 left-8 flex flex-col items-start gap-2 opacity-40">
                      <div className="w-24 h-[1.5px] bg-primary" />
                      <div className="w-12 h-[1.5px] bg-primary" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Secondary Column (Mini Cards) */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <AnimatePresence mode="popLayout">
              {miniProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  className="group relative bg-white p-7 md:p-8 rounded-[2.5rem] border border-neutral-300 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 flex flex-col justify-center min-h-[190px]"
                >
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="w-32 h-32 bg-primary/[0.03] rounded-3xl p-3 overflow-hidden flex-shrink-0 relative shadow-inner border border-primary/10">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain relative z-10 group-hover:scale-115 transition-transform duration-700"
                      />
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
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-black shadow-lg border-4 border-white">
                    {product.id}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {!isExpanded && (
              <motion.button 
                onClick={() => setIsExpanded(true)}
                className="w-full flex flex-col justify-center items-center py-12 rounded-[2.5rem] border-2 border-dashed border-primary/30 bg-primary/[0.02] text-center space-y-4 shadow-sm hover:bg-primary/5 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center text-primary shadow-inner">
                  <Plus size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Load More Archive</p>
                  <p className="text-[10px] text-neutral-500 font-medium">Click to reveal the remaining items</p>
                </div>
              </motion.button>
            )}
          </div>
        </div>

        {/* Unified Statistics Footer */}
        <div className="mt-20 pt-12 border-t border-neutral-200 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex gap-12 shrink-0">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Production</p>
              <p className="text-sm font-bold text-black font-serif">Limited Batch Release</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Standard</p>
              <p className="text-sm font-bold text-black font-serif">Pro-Tactical Grade</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-neutral-400">
            <span className="text-[11px] uppercase font-extrabold tracking-[0.4em] text-black">Collection Progress</span>
            <div className="w-64 h-2 bg-neutral-200 rounded-full overflow-hidden">
              <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: `${(miniProducts.length / 7) * 100}%` }}
                 className="h-full bg-primary" 
              />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] font-serif">{bigProducts.length + miniProducts.length}/11</span>
          </div>
        </div>

      </div>
    </section>
  );
}
