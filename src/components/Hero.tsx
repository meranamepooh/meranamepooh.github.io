import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-microscopy.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Confocal Microscopy Equipment" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Divisional Bioimaging Facility
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 font-light">
            Advanced microscopy equipment and expert training for high-resolution imaging in biological sciences research.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a href="#equipment">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 transition-all duration-300 hover:scale-105">
                View Equipment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
