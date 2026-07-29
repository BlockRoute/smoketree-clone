import { HeroSection } from "@/components/HeroSection";
import { QuickAccessSection } from "@/components/QuickAccessSection";
import { StayConnectedSection } from "@/components/StayConnectedSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <QuickAccessSection />
      <StayConnectedSection />
      <ContactSection />
    </main>
  );
}
