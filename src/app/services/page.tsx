"use client";

import { KineticNavigation } from "@/components/KineticNavigation";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceProcess from "@/components/services/ServiceProcess";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <KineticNavigation />

      <ServicesHero />

      <ServiceGrid />

      <ServiceProcess />

      <div className="bg-white">
        <ContactCTA />
      </div>

      <Footer />
    </main>
  );
}
