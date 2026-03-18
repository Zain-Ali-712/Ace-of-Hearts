import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import FAQ from "@/components/contact/FAQ";
import { KineticNavigation } from "@/components/KineticNavigation";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <KineticNavigation />

      <ContactHero />

      <ContactForm />

      <FAQ />

      <Footer />
    </main>
  );
}
