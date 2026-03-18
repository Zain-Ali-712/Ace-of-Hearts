"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, HelpCircle } from "lucide-react";
import Image from "next/image";

export default function FAQ() {
  const faqs = [
    {
      q: "What areas do you cover for pack walks?",
      a: "We currently provide pack walking services across the central and greater suburban areas. Please contact us with your specific location to check availability in your neighbourhood."
    },
    {
      q: "Is my dog eligible for group pack walks?",
      a: "All dogs undergo an initial assessment. We ensure every member of the pack is socially compatible and safe to walk in a group setting to maintain a stress-free environment."
    },
    {
      q: "What training methods do you use?",
      a: "We strictly use positive reinforcement and science-based methods. Our philosophy focuses on clear communication, trust-building, and rewarding desired behaviours without force."
    },
    {
      q: "How long are the training sessions?",
      a: "Standard behavioural sessions are typically 60-90 minutes, while puppy foundation visits are shorter (around 45 minutes) to accommodate their developing attention spans."
    },
    {
      q: "Do you offer private 1-on-1 sessions?",
      a: "Yes! While we love pack walking, we specialize in 1-on-1 behavioural training to address specific issues like reactivity, anxiety, or basic obedience in your home environment."
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06] select-none">
          <span className="text-[25vw] font-serif font-black leading-none text-transparent uppercase"
            style={{ WebkitTextStroke: '5px rgba(10, 31, 64, 0.8)' }}>
            HELP
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.3em] border border-primary/20">
            <HelpCircle className="w-3.5 h-3.5" />
            Common Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
            Frequently Asked <br />
            <span className="text-primary">Pack Inquiries.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          
          {/* Left Side: Image Context */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full hidden lg:block"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
               <div className="absolute -inset-4 bg-[#f0f7ff] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] -z-10" />
               <div className="relative w-full h-full overflow-hidden [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl border-[10px] border-white group">
                  <Image
                    src="/pack3.jpg"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    alt="Answering your questions"
                  />
               </div>
            </div>
          </motion.div>

          {/* Right Side: Compact Accordion List */}
          <div className="flex-[1.5] w-full space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    activeIndex === i 
                      ? "bg-white border-primary shadow-lg" 
                      : "bg-[#f8fafc] border-neutral-200 hover:border-primary/30"
                  }`}>
                  <button
                    onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                    className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4"
                  >
                    <span className={`text-base md:text-lg font-bold font-serif transition-colors duration-300 ${
                      activeIndex === i ? "text-primary" : "text-black group-hover:text-primary"
                    }`}>
                      {faq.q}
                    </span>
                    
                    <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 border ${
                      activeIndex === i 
                        ? "bg-primary border-primary text-white rotate-45" 
                        : "bg-white border-neutral-200 text-primary"
                    }`}>
                      <Plus size={18} strokeWidth={2.5} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {activeIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-5 pt-0">
                          <p className="text-neutral-600 font-sans font-medium text-sm md:text-base leading-relaxed p-4 bg-white rounded-xl border border-neutral-100 italic-none">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}

            <div className="pt-6 text-center lg:text-left">
                <p className="text-[11px] text-neutral-400 font-bold uppercase tracking-widest">
                  Still have questions? <a href="#contact-form" className="text-primary hover:underline ml-2">Contact us directly</a>
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
