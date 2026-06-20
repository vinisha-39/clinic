import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Specializations from "@/components/Specializations";
import Approach from "@/components/Approach";
import WhyChooseUsSection from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Appointment from "@/components/Appointment";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Specializations />
        <Approach />
        <WhyChooseUsSection />
        <Testimonials />
        <Gallery />
        <Appointment />
      </main>
      <Footer />
    </>
  );
}
