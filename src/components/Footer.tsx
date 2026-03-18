"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a1f40] text-white pt-20 pb-10 overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
          
          {/* Brand & Tagline Section */}
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative h-14 w-14 bg-white rounded-full p-2 transition-transform duration-500 group-hover:rotate-12">
                <Image 
                  src="/logo.png" 
                  alt="Ace of Hearts" 
                  fill 
                  className="object-contain p-2"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-white leading-none">Ace Of Hearts</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary/80 font-bold mt-1">Training & Pack Walking</span>
              </div>
            </Link>
            
            <p className="text-white/70 text-lg font-sans font-medium leading-relaxed max-w-md">
              Qualified trainer for dogs of all ages, breeds and behaviour problems, here to help you all the way!
            </p>

            <div className="flex items-center gap-4 pt-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Facebook size={20} className="text-white group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
              >
                <Instagram size={20} className="text-white group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary/60">Quick Exploration</h4>
            <nav className="flex flex-col gap-5">
              {[
                { name: 'About Olivia', href: '/about' },
                { name: 'Our Services', href: '/services' },
                { name: 'The Pack Shop', href: '/shop' },
                { name: 'Community Hub', href: '/community' },
                { name: 'Book a Session', href: '/contact' }
              ].map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="group flex items-center justify-between text-white/80 hover:text-white transition-colors font-serif text-lg"
                >
                  {link.name}
                  <ArrowUpRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary/60">Get In Touch</h4>
            <div className="space-y-6">
              <a 
                href="tel:+64273236048" 
                className="flex items-start gap-4 group"
              >
                <div className="mt-1 w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Phone size={18} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Call Us Anywhere</p>
                  <p className="text-xl font-sans font-bold group-hover:text-primary transition-colors">+64 27 323 6048</p>
                </div>
              </a>

              <a 
                href="mailto:aceofheartstraining@gmail.com" 
                className="flex items-start gap-4 group"
              >
                <div className="mt-1 w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Mail size={18} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Email Our Team</p>
                  <p className="text-xl font-sans font-bold group-hover:text-primary transition-colors break-all">aceofheartstraining@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 group">
                <div className="mt-1 w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Our Location</p>
                  <p className="text-lg font-serif">Auckland, New Zealand</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">
            © {currentYear} Ace Of Hearts Training. Created with Heart & Soul.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
