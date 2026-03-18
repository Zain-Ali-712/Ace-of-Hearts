"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";

// Register GSAP Plugins safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
}

export function KineticNavigation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
        gsap.defaults({ ease: "main", duration: 0.7 });
      }
    } catch (e) {
      console.warn("CustomEase failed to load, falling back to default.", e);
      gsap.defaults({ ease: "power2.out", duration: 0.7 });
    }

    const ctx = gsap.context(() => {
      const menuItems = containerRef.current!.querySelectorAll(".menu-list-item[data-shape]");
      const shapesContainer = containerRef.current!.querySelector(".ambient-background-shapes");
      
      menuItems.forEach((item) => {
        const shapeIndex = item.getAttribute("data-shape");
        const shape = shapesContainer ? shapesContainer.querySelector(`.bg-shape-${shapeIndex}`) : null;
        
        if (!shape) return;

        const shapeEls = shape.querySelectorAll(".shape-element");

        const onEnter = () => {
             if (shapesContainer) {
                 shapesContainer.querySelectorAll(".bg-shape").forEach((s) => s.classList.remove("active"));
             }
             shape.classList.add("active");
             
             gsap.fromTo(shapeEls, 
                { scale: 0.5, opacity: 0, rotation: -10 },
                { scale: 1, opacity: 1, rotation: 0, duration: 0.6, stagger: 0.08, ease: "back.out(1.7)", overwrite: "auto" }
             );
        };
        
        const onLeave = () => {
            gsap.to(shapeEls, {
                scale: 0.8, opacity: 0, duration: 0.3, ease: "power2.in",
                onComplete: () => shape.classList.remove("active"),
                overwrite: "auto"
            });
        };

        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mouseleave", onLeave);
        
        (item as any)._cleanup = () => {
            item.removeEventListener("mouseenter", onEnter);
            item.removeEventListener("mouseleave", onLeave);
        };
      });
      
    }, containerRef);

    return () => {
        ctx.revert();
        if (containerRef.current) {
            const items = containerRef.current.querySelectorAll(".menu-list-item[data-shape]");
            items.forEach((item: any) => item._cleanup && item._cleanup());
        }
    };
  }, []);

  useEffect(() => {
      if (!containerRef.current) return;
      
      const ctx = gsap.context(() => {
        const navWrap = containerRef.current!.querySelector(".nav-overlay-wrapper");
        const menu = containerRef.current!.querySelector(".menu-content");
        const overlay = containerRef.current!.querySelector(".overlay");
        const bgPanels = containerRef.current!.querySelectorAll(".backdrop-layer");
        const menuLinks = containerRef.current!.querySelectorAll(".nav-link");
        const fadeTargets = containerRef.current!.querySelectorAll("[data-menu-fade]");
        
        const menuButton = containerRef.current!.querySelector(".nav-close-btn");
        const menuButtonTexts = menuButton?.querySelectorAll("p");
        const menuButtonIcon = menuButton?.querySelector(".menu-button-icon");

        const tl = gsap.timeline();
        
        if (isMenuOpen) {
            if (navWrap) navWrap.setAttribute("data-nav", "open");
            
            tl.set(navWrap, { display: "block" })
              .set(menu, { xPercent: 0 }, "<");

            if (menuButtonTexts && menuButtonTexts.length > 0) {
              tl.fromTo(menuButtonTexts, { yPercent: 0 }, { yPercent: -100, stagger: 0.2 });
            }

            if (menuButtonIcon) {
              tl.fromTo(menuButtonIcon, { rotate: 0 }, { rotate: 315 }, "<");
            }
              
            tl.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, "<")
              .fromTo(bgPanels, { xPercent: 101 }, { xPercent: 0, stagger: 0.12, duration: 0.575 }, "<")
              .fromTo(menuLinks, { yPercent: 140, rotate: 10 }, { yPercent: 0, rotate: 0, stagger: 0.05 }, "<+=0.35");
              
            if (fadeTargets.length) {
                tl.fromTo(fadeTargets, { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, stagger: 0.04, clearProps: "all" }, "<+=0.2");
            }

        } else {
            if (navWrap) navWrap.setAttribute("data-nav", "closed");

            tl.to(overlay, { autoAlpha: 0 })
              .to(menu, { xPercent: 120 }, "<");

            if (menuButtonTexts && menuButtonTexts.length > 0) {
              tl.to(menuButtonTexts, { yPercent: 0 }, "<");
            }

            if (menuButtonIcon) {
              tl.to(menuButtonIcon, { rotate: 0 }, "<");
            }

            tl.set(navWrap, { display: "none" });
        }

      }, containerRef);
      
      return () => ctx.revert();
  }, [isMenuOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape" && isMenuOpen) {
            setIsMenuOpen(false);
        }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div ref={containerRef} className="relative z-[100]">
        <div className="fixed top-0 left-0 right-0 z-50 py-4 px-6">
          <header className="flex items-center justify-between container mx-auto bg-white/10 backdrop-blur-md rounded-full px-6 py-2 border border-white/20 shadow-lg">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-10 w-10">
                <Image src="/logo.png" alt="Ace of Hearts" fill className="object-contain" />
              </div>
              <span className="text-xl font-playfair font-bold text-primary tracking-tight">Ace Of Hearts</span>
            </Link>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 text-xs font-montserrat uppercase tracking-widest text-primary/60">
                <span className="toggle-text">click me</span>
              </div>
              
              <button 
                onClick={toggleMenu}
                className="nav-close-btn flex items-center gap-3 bg-primary text-white px-5 py-2 rounded-full hover:scale-105 transition-transform overflow-hidden relative"
              >
                <div className="menu-button-text h-6 relative overflow-hidden flex flex-col items-center">
                  <p className="p-large font-montserrat font-semibold leading-6">Menu</p>
                  <p className="p-large font-montserrat font-semibold leading-6">Close</p>
                </div>
                <div className="icon-wrap">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" className="menu-button-icon transition-transform">
                    <path d="M7.33333 16V0L8.66667 0V16L7.33333 16Z" fill="currentColor" />
                    <path d="M16 8.66667L0 8.66667L0 7.33333L16 7.33333L16 8.66667Z" fill="currentColor" />
                  </svg>
                </div>
              </button>
            </div>
          </header>
        </div>

      <section className="fullscreen-menu-container">
        <div data-nav="closed" className="nav-overlay-wrapper fixed inset-0 z-[60] overflow-hidden" style={{ display: 'none' }}>
          <div className="overlay absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeMenu}></div>
          <nav className="menu-content absolute right-0 top-0 bottom-0 w-full md:w-[60vw] lg:w-[40vw] flex">
            <div className="menu-bg absolute inset-0 overflow-hidden flex">
              <div className="backdrop-layer w-full bg-white border-l border-neutral-100 shadow-2xl"></div>

              <div className="ambient-background-shapes absolute inset-0 pointer-events-none opacity-60">
                <svg className="bg-shape bg-shape-1 absolute inset-0 w-full h-full opacity-0 transition-opacity active:opacity-100" viewBox="0 0 400 400">
                  <circle className="shape-element" cx="80" cy="120" r="40" fill="#3b537f26" />
                  <circle className="shape-element" cx="300" cy="80" r="60" fill="#3b537f1a" />
                  <circle className="shape-element" cx="200" cy="300" r="80" fill="#0000000d" />
                </svg>

                <svg className="bg-shape bg-shape-2 absolute inset-0 w-full h-full opacity-0 transition-opacity active:opacity-100" viewBox="0 0 400 400">
                  <path className="shape-element" d="M0 200 Q100 100, 200 200 T 400 200" stroke="#3b537f33" strokeWidth="60" fill="none" />
                </svg>

                <svg className="bg-shape bg-shape-3 absolute inset-0 w-full h-full opacity-0 transition-opacity active:opacity-100" viewBox="0 0 400 400">
                    {Array.from({ length: 4 }).map((_, i) => (
                        Array.from({ length: 4 }).map((_, j) => (
                            <circle key={`${i}-${j}`} className="shape-element" cx={50 + i * 100} cy={50 + j * 100} r="8" fill="#3b537f4d" />
                        ))
                    ))}
                </svg>

                <svg className="bg-shape bg-shape-4 absolute inset-0 w-full h-full opacity-0 transition-opacity active:opacity-100" viewBox="0 0 400 400">
                  <path className="shape-element" d="M100 100 Q150 50, 200 100 Q250 150, 200 200 Q150 250, 100 200 Q50 150, 100 100" fill="#3b537f1f" />
                </svg>

                <svg className="bg-shape bg-shape-5 absolute inset-0 w-full h-full opacity-0 transition-opacity active:opacity-100" viewBox="0 0 400 400">
                  <line className="shape-element" x1="0" y1="100" x2="300" y2="400" stroke="#3b537f26" strokeWidth="30" />
                  <line className="shape-element" x1="100" y1="0" x2="400" y2="300" stroke="#0000001a" strokeWidth="25" />
                </svg>
              </div>
            </div>

            <div className="menu-content-wrapper relative z-10 w-full flex flex-col justify-end pb-12 px-6 md:px-12 lg:px-24 h-screen pt-12 md:pt-20 lg:pt-32">
              {/* Internal Close Button - Free Style */}
              <div className="absolute top-4 right-4" data-menu-fade>
                <button 
                  onClick={closeMenu}
                  className="group flex items-center gap-3 text-neutral-400 hover:text-primary transition-all p-6"
                >
                  <span className="text-[10px] uppercase tracking-[0.4em] font-sans font-bold group-hover:mr-2 transition-all opacity-0 group-hover:opacity-100">Close</span>
                  <div className="relative w-6 h-6 flex items-center justify-center">
                    <div className="absolute w-6 h-0.5 bg-neutral-300 group-hover:bg-primary rotate-45 transition-transform duration-500" />
                    <div className="absolute w-6 h-0.5 bg-neutral-300 group-hover:bg-primary -rotate-45 transition-transform duration-500" />
                  </div>
                </button>
              </div>

              <ul className="menu-list space-y-6 mb-16">
                {[
                  { name: "Home", href: "/", shape: "1" },
                  { name: "About", href: "/about", shape: "1" },
                  { name: "Services", href: "/services", shape: "3" },
                  { name: "Shop", href: "/shop", shape: "2" },
                  { name: "Contact Us", href: "/contact", shape: "5" },
                ].map((link) => (
                  <li key={link.name} className="menu-list-item overflow-hidden" data-shape={link.shape}>
                    <Link href={link.href} className="nav-link block group overflow-hidden relative" onClick={closeMenu}>
                      <div className="relative z-10">
                        <p className="nav-link-text text-4xl md:text-6xl font-serif text-black group-hover:text-primary transition-colors duration-500 transform-gpu leading-none tracking-tighter">
                          {link.name}
                        </p>
                      </div>
                      <div className="nav-link-hover-bg absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                    </Link>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-t border-neutral-100 pt-10" data-menu-fade>
                <div className="space-y-4">
                    <div className="flex flex-col gap-1">
                        <p className="text-[9px] font-sans uppercase tracking-[0.3em] text-neutral-400 font-bold">Get in Touch</p>
                        <a href="mailto:aceofheartstraining@gmail.com" className="text-xl font-sans text-black hover:text-primary transition-colors font-semibold">
                            aceofheartstraining@gmail.com
                        </a>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                   <div className="h-px w-8 bg-neutral-200" />
                   <div className="flex items-center gap-4 text-neutral-400">
                       <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Instagram className="h-4 w-4" /></a>
                       <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Facebook className="h-4 w-4" /></a>
                   </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </section>
      
      <style jsx global>{`
        .nav-overlay-wrapper[data-nav="open"] {
          pointer-events: auto;
        }
        .nav-overlay-wrapper[data-nav="closed"] {
          pointer-events: none;
        }
        .bg-shape.active {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
}
