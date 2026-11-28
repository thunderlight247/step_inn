import Hero from "@/components/homepage/Hero";
import ServiceStrip from "@/components/homepage/ServiceStrip";
import Sections from "@/components/homepage/Sections";
import ProductGrid from "@/components/homepage/ProductGrid";
import LocationSection from "@/components/homepage/LocationSection";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[2560px] flex-col items-center">
      <Hero />
      <ServiceStrip />
      <Sections />
      <ProductGrid />
      <LocationSection />
    </main>
  );
}
