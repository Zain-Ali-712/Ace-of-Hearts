"use client";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactCTA() {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden bg-[#f0f7ff]">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#3b537f 1px, transparent 1px), linear-gradient(90deg, #3b537f 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
        {/* Glow accents */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-sans font-bold uppercase tracking-widest mb-6 border border-primary/20">
            <Sparkles className="w-3 h-3" />
            Join the Pack
          </div>

          {/* Headline - No Italics, Consistent Style */}
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight mb-8">
            Transform Your <br />
            <span className="text-primary">Relationship Today.</span>
          </h2>

          {/* Subtext */}
          <p className="text-lg text-neutral-600 font-sans font-medium max-w-2xl mx-auto mb-10">
            Experience the harmony of a professional training journey.
            From behavioral shifts to reliable obedience, we are here to help.
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              size="lg"
              className="bg-black text-white hover:bg-primary px-10 py-6 rounded-full font-bold text-xs tracking-widest uppercase transition-all duration-500 shadow-xl group"
              onClick={() => window.location.href = "/contact"}
            >
              Get Started Now
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-neutral-200 text-black hover:bg-primary hover:text-white hover:border-primary px-10 py-6 rounded-full font-bold text-xs tracking-widest uppercase transition-all duration-500 bg-white"
              onClick={() => window.location.href = "/services"}
            >
              Our Services
            </Button>
          </div>

          {/* Social Hint */}
          <div className="mt-12 flex items-center justify-center gap-6 opacity-60 hover:opacity-100 transition-opacity">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[10px] text-black font-sans font-bold uppercase tracking-[0.3em] hover:text-primary transition-colors">Instagram</a>
            <div className="w-1.5 h-1.5 bg-primary/20 rounded-full" />
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[10px] text-black font-sans font-bold uppercase tracking-[0.3em] hover:text-primary transition-colors">Facebook</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}