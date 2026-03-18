import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutPhilosophy from "@/components/about/AboutPhilosophy";
import DogGallery from "@/components/about/DogGallery";
import { KineticNavigation } from "@/components/KineticNavigation";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "About Olivia | Ace of Hearts Dog Training",
  description: "Learn about the mission, qualifications, and the heart behind Ace of Hearts Dog Training. Meet Olivia and her pack.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <KineticNavigation />

      <AboutHero />

      <AboutPhilosophy />

      <AboutStory />
      <DogGallery />

      <div className="bg-white">
        <ContactCTA />
      </div>

      <Footer />
    </main>
  );
}
