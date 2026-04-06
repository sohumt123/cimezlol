import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Pipeline from "@/components/sections/Pipeline";
import Features from "@/components/sections/Features";
import UploadDemo from "@/components/sections/UploadDemo";
import Dashboard from "@/components/sections/Dashboard";
import Security from "@/components/sections/Security";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Pipeline />
      <Features />
      <UploadDemo />
      <Dashboard />
      <Security />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
