import Hero from "@/components/hero-home";
import BusinessCategories from "@/components/business-categories";
import FeaturesPlanet from "@/components/features-planet";
import LargeTestimonial from "@/components/large-testimonial";
import Gallery from "@/components/gallery";
import Cta from "@/components/cta";

export const metadata = {
  title: "Chill Thrive",
  description: "Wellness, Recovery & Ice Bath Experience",
};



export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Business Categories */}
      <section className="py-20">
        <BusinessCategories />
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <FeaturesPlanet />
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <LargeTestimonial />
      </section>

      {/* Gallery */}
      <section className="py-20 bg-gray-50">
        <Gallery />
      </section>

      {/* Call To Action */}
      <section className="py-20">
        <Cta />
      </section>
    </>
  );
}