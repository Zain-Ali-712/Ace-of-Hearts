"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Send, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  return (
    <section id="contact-form" className="relative py-24 md:py-32 bg-[#f8fafc] overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] select-none">
          <span className="text-[25vw] font-serif font-black leading-none text-transparent uppercase"
            style={{ WebkitTextStroke: '5px rgba(10, 31, 64, 0.8)' }}>
            REACH
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Contact Info & Photo Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-12 lg:sticky lg:top-32"
          >
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-black leading-tight">
                Let&apos;s Start a <br />
                <span className="text-primary">Conversation Today.</span>
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed font-sans font-medium max-w-md">
                We value every message. Whether it&apos;s a quick question or a detailed inquiry, 
                we ensure dedicated attention to every pet owner.
              </p>
            </div>

            {/* Direct Contact Cards - High Contrast on f8fafc bg */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Mail, title: "Email Address", val: "aceofheartstraining@gmail.com", href: "mailto:aceofheartstraining@gmail.com" },
                { icon: Instagram, title: "Instagram DM", val: "@aceofheartstraining", href: "https://instagram.com" },
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="bg-white p-6 rounded-[2rem] border border-neutral-300 shadow-sm hover:shadow-2xl hover:border-primary/40 transition-all duration-500 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                    <item.icon size={20} />
                  </div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 mb-1">{item.title}</h3>
                  <p className="text-sm font-bold text-black break-words">{item.val}</p>
                </a>
              ))}
            </div>

            {/* Featured Image with Signature Border */}
            <div className="relative w-full aspect-video group mt-8">
              <div className="absolute -inset-4 bg-primary/5 rounded-[40%_60%_70%_30%/40%_40%_60%_50%] animate-pulse -z-10" />
              <div className="relative w-full h-full overflow-hidden [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl border-[10px] border-white group-hover:rounded-3xl transition-all duration-1000">
                <Image
                  src="/pack2.jpg"
                  fill
                  className="object-cover"
                  alt="Professional pack training"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Side: High-Premium Form with Enhanced Contrast */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-neutral-300 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.15)] relative overflow-hidden">
               {/* Decorative Inner Pattern */}
               <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.05] rotate-12 -translate-y-12 translate-x-12 pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-primary">
                    <path d="M50 0 L100 50 L50 100 L0 50 Z" />
                  </svg>
               </div>

               <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-600 ml-4">First Name</label>
                      <input 
                        type="text" 
                        placeholder="First Name"
                        className="w-full bg-slate-50 border border-neutral-300 px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all font-sans font-medium text-black placeholder:text-neutral-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-600 ml-4">Last Name</label>
                      <input 
                        type="text" 
                        placeholder="Last Name"
                        className="w-full bg-slate-50 border border-neutral-300 px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all font-sans font-medium text-black placeholder:text-neutral-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-600 ml-4">Email Address</label>
                    <input 
                        type="email" 
                        placeholder="Email Address"
                        className="w-full bg-slate-50 border border-neutral-300 px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all font-sans font-medium text-black placeholder:text-neutral-400"
                      />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-600 ml-4">Topic / Subject</label>
                    <div className="relative">
                      <select className="w-full bg-slate-50 border border-neutral-300 px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all font-sans font-medium appearance-none text-black">
                        <option>Pack Walking Inquiry</option>
                        <option>Behavioural Training</option>
                        <option>Puppy Foundations</option>
                        <option>General Question</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-600 ml-4">How can we help?</label>
                    <textarea 
                      rows={5}
                      placeholder="Tell us about you and your dog..."
                      className="w-full bg-slate-50 border border-neutral-300 px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all font-sans font-medium resize-none text-black placeholder:text-neutral-400"
                    />
                  </div>

                  <Button className="w-full h-16 bg-black text-white hover:bg-primary rounded-2xl font-bold text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl group">
                    Send Inquiry
                    <Send className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>
                  
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
                      Active: Responding within 24 hours
                    </p>
                  </div>
               </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
