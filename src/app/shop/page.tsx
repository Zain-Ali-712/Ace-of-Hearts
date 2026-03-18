import React from "react";
import { KineticNavigation } from "@/components/KineticNavigation";
import ShopHero from "@/components/shop/ShopHero";
import ProductGrid from "@/components/shop/ProductGrid";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Vault - Ace of Hearts Professional Dog Training Equipment",
  description: "Elite, robust, and field-tested gear for professional dog training and high-drive performance.",
};

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-white">
      <KineticNavigation />
      <ShopHero />
      <ProductGrid />
      <div className="bg-white">
        <ContactCTA />
      </div>
      <Footer />
    </main>
  );
}
