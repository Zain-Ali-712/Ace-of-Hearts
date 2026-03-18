"use client";

import { KineticNavigation } from "@/components/KineticNavigation";
import { Hero } from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import MiniServices from "@/components/MiniServices";
import MiniShop from "@/components/MiniShop";
import Community from "@/components/Community";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Heart, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <KineticNavigation />
      <Hero />
      <AboutMe />
      <Community />
      <MiniServices />
      <MiniShop />
      <ContactCTA />
      
      <Footer />
    </main>
  );
}
