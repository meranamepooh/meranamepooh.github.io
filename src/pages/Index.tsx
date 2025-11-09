import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Equipment from "@/components/Equipment";
import MicroscopyInsights from "@/components/MicroscopyInsights";
import Fluorophores from "@/components/Fluorophores";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Guidelines from "@/components/Guidelines";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Equipment />
        <MicroscopyInsights />
        <Fluorophores />
        <Services />
        <Team />
        <Guidelines />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
