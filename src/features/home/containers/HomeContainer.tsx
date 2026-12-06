import Consultation from "@/components/layouts/Landing/Consultation";
import Footer from "@/components/layouts/Landing/Footer";
import Header from "@/components/layouts/Landing/Header";
import Hero from "@/components/layouts/Landing/Hero";
import OurDoctors from "@/components/layouts/Landing/OurDoctors";
import OurNews from "@/components/layouts/Landing/OurNews";
import OurOffer from "@/components/layouts/Landing/OurOffer";
import Sections from "@/components/layouts/Landing/Sections";
import Welcome from "@/components/layouts/Landing/Welcome";
export default function HomeContainer() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="px-6 py-20 max-sm:px-5 max-sm:py-[52px]">
          <Welcome />
        </section>
        <section className="bg-secondary">
          <OurOffer />
        </section>
        <section className="px-6 py-20 max-sm:px-5 max-sm:py-[52px]">
          <Sections />
        </section>
        <section className="px-6 py-20 max-sm:px-5 max-sm:py-[52px] bg-secondary">
          <Consultation />
        </section>
        <section className="px-6 py-20 max-sm:px-5 max-sm:py-[52px]">
          <OurDoctors />
        </section>
        <section className="px-6 py-20 max-sm:px-5 max-sm:py-[52px] bg-secondary">
          <OurNews />
        </section>
      </main>
      <Footer />
    </>
  );
}
