"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart } from "lucide-react";

export default function AboutStory() {
  const images = ["/fav1.jpg", "/fav2.jpg", "/fav3.jpg"];

  return (
    <section id="acey-story" className="relative py-24 md:py-32 bg-[#f0f7ff] overflow-hidden">
      {/* Background Atmosphere - Premium Dotted Grid & Decorative Text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1] select-none">
          <span className="text-[30vw] font-serif font-black leading-none text-transparent uppercase"
            style={{ WebkitTextStroke: '6px rgba(10, 31, 64, 0.8)' }}>
            HEART
          </span>
        </div>
        
        {/* Site Standard Dotted Pattern */}
        <div className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(#3b537f 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Story + Bottom Gallery */}
          <div className="flex-1 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">
                <Heart className="w-3.5 h-3.5" fill="currentColor" />
                The Heart Of Ace
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
                Honoring My <br />
                <span className="text-primary">Best Friend Acey.</span>
              </h2>

              <div className="relative">
                <div className="absolute -left-10 -top-8 text-[140px] font-serif text-primary/5 select-none leading-none">“</div>
                <div className="space-y-6 text-neutral-500 font-sans font-medium text-lg leading-relaxed relative z-10">
                  <p>
                    Today marked one of the hardest days of my life, my heart hurts, I said goodbye to my best friend, my side kick and the boy who started it all as he crossed the rainbow bridge.
                  </p>
                  <p>
                    Thank you for being the best dog anybody could ever ask for, I owe you everything and more, you’re pain free now my baby, I love you and there’s not a day you won’t be missed. Life won’t be the same without you, Forever in our heart Acey pup.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Left Column Bottom Gallery (fav2, fav3) */}
            <div className="grid grid-cols-2 gap-6">
              {images.slice(1).map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="relative aspect-square overflow-hidden [border-radius:40%_60%_70%_30%/30%_70%_40%_60%] shadow-xl border-[8px] border-white group"
                >
                  <Image
                    src={src}
                    alt={`Acey pup memory ${i + 2}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      if (src === "/fav3.jpg") e.currentTarget.style.display = 'none';
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Featured Image (fav1) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full lg:sticky lg:top-40"
          >
            <div className="relative w-full aspect-[4/5] group">
              {/* Pulsing Decorative Blobs */}
              <div className="absolute -inset-8 bg-primary/5 rounded-[40%_60%_70%_30%/40%_40%_60%_50%] animate-pulse -z-10" />
              
              {/* Main Featured Image Portal */}
              <div className="relative w-full h-full overflow-hidden [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] shadow-[0_60px_100px_-30px_rgba(0,0,0,0.4)] border-[12px] border-white transition-all duration-1000 group-hover:rounded-[30%_70%_70%_30%/30%_30%_70%_70%]">
                <Image
                  src={images[0]}
                  alt="Acey pup - The boy who started it all"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              
              {/* Floating Label - Blue for better contrast */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                className="absolute -bottom-8 -left-8 bg-[#3b537f] p-6 rounded-[2.5rem] shadow-2xl z-20 max-w-[200px]"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">Our Inspiration</p>
                <p className="text-xl font-bold font-serif text-white leading-tight">Acey pup: <br />Forever Missed.</p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
