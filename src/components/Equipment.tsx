import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Microscope, AlertCircle, ExternalLink } from "lucide-react";
import { Badge } from "./ui/badge";
import { useState } from "react";
import elyra7Image from "@/assets/zeiss-elyra7.jpg";
import zeissLcmImage from "@/assets/zeiss-lcm.jpg";
import leicaSp8Image from "@/assets/leica-sp8.jpg";
import andorDragonflyImage from "@/assets/andor-dragonfly.jpg";
import zeissAiryscanImage from "@/assets/zeiss-airyscan.jpg";
import nikonTi2Image from "@/assets/nikon-ti2.jpg";
import nikonTirfImage from "@/assets/nikon-tirf.jpg";
import nikonLedImage from "@/assets/nikon-led.jpg";

interface EquipmentItem {
  name: string;
  description: string;
  objectives: string[];
  specifications: string[];
  image?: string;
  facultyIncharge?: {
    name: string;
    website: string;
  } | {
    name: string;
    website: string;
  }[];
  limitedAccess?: {
    days: string;
    note: string;
  };
}

const Equipment = () => {
  // Hardcoded service status - to be made admin-controlled later
  const serviceStatus: Record<string, boolean> = {
    "Zeiss LSM 880 with Airyscan": true,
    "Zeiss LCM": true,
    "Andor Dragonfly": true,
  };

  const facilityEquipment: EquipmentItem[] = [
    {
      name: "Zeiss Elyra 7 Lattice SIM²",
      description: "Super-resolution structured illumination microscopy system for live-cell imaging with lattice light-sheet capabilities.",
      objectives: ["10×", "20×", "40×", "63× (1.46 NA TIRF)", "63× (1.4 NA)"],
      specifications: [
        "Lattice SIM² technology for minimal phototoxicity",
        "Super-resolution down to ~120 nm lateral resolution",
        "Fast 3D imaging capabilities",
        "Ideal for dynamic live-cell studies",
        "Camera: Hamamatsu ORCA Fusion BT sCMOS"
      ],
      image: elyra7Image
    },
    {
      name: "Zeiss LSM 880 with Airyscan",
      description: "High-performance confocal microscope with Airyscan detector for enhanced resolution and sensitivity.",
      objectives: ["10×", "20×", "40×", "63×", "100×"],
      specifications: [
        "Airyscan detection for 1.7× improved resolution",
        "32-channel GaAsP detector array",
        "Spectral unmixing capabilities",
        "High sensitivity and speed"
      ],
      image: zeissAiryscanImage
    },
    {
      name: "Zeiss LCM",
      description: "Laser capture microdissection system for precise tissue dissection and sample isolation.",
      objectives: ["Specialized objectives for LCM"],
      specifications: [
        "Contamination-free sample collection",
        "UV laser cutting technology",
        "Compatible with various sample types",
        "Ideal for genomic and proteomic studies"
      ],
      image: zeissLcmImage
    },
    {
      name: "Leica SP8 FALCON",
      description: "Advanced confocal microscope with fluorescence lifetime imaging (FLIM) capabilities and white light laser.",
      objectives: ["10×", "20×", "40×", "63× (Water, 1.2 NA)", "63× (Oil, 1.4 NA)"],
      specifications: [
        "White light laser (470-670 nm) for flexible fluorophore selection",
        "FALCON FLIM for lifetime-based imaging",
        "Hybrid detectors (HyD) for high sensitivity",
        "Spectral detection system",
        "FRAP and photoactivation capabilities"
      ],
      image: leicaSp8Image
    },
    {
      name: "Andor Dragonfly",
      description: "High-speed spinning disk confocal system optimized for live-cell imaging with minimal phototoxicity.",
      objectives: ["10×", "20×", "40×", "63×", "100×"],
      specifications: [
        "Dual Nipkow spinning disk technology",
        "Ultra-fast acquisition speeds",
        "Low phototoxicity for long-term imaging",
        "Borealis illumination for uniform field",
        "Integrated super-resolution options",
        "Detector: Sona sCMOS camera"
      ],
      image: andorDragonflyImage
    },
  ];

  const limitedAccessEquipment: EquipmentItem[] = [
    {
      name: "Nikon Ti2 Spinning Disk Confocal",
      description: "High-speed spinning disk confocal system on Nikon Ti2 platform for fast live-cell imaging with minimal phototoxicity.",
      objectives: ["10×", "20×", "40×", "60×", "100×"],
      specifications: [
        "Ultra-wide 25mm field of view",
        "Perfect Focus System for real-time drift correction",
        "Yokogawa spinning disk technology",
        "Fast acquisition speeds for dynamic processes",
        "Minimal photobleaching and phototoxicity",
        "Ideal for long-term live-cell imaging"
      ],
      image: nikonTi2Image,
      facultyIncharge: [
        {
          name: "Prof. Sudha Kumari",
          website: "https://sudhakm.wixsite.com/immunosurveillance-l"
        },
        {
          name: "Prof. Nikhil Gandasi",
          website: "https://dbg.iisc.ac.in/people/nikhil-gandasi/"
        }
      ],
      limitedAccess: {
        days: "Mondays only",
        note: "Available for external users on Mondays only"
      }
    },
    {
      name: "Nikon TIRF Microscope",
      description: "Total Internal Reflection Fluorescence microscopy system for visualization of single molecules and events at the cell membrane with exceptional signal-to-noise ratio.",
      objectives: ["60×", "100× TIRF objectives"],
      specifications: [
        "Selective illumination of ~100 nm near the coverslip",
        "Eliminates out-of-focus fluorescence",
        "Ideal for membrane dynamics and single-molecule imaging",
        "High-sensitivity sCMOS camera",
        "Perfect for studying protein-membrane interactions"
      ],
      image: nikonTirfImage,
      facultyIncharge: {
        name: "Prof. Mahipal Ganji",
        website: "https://ganjilab.org/"
      },
      limitedAccess: {
        days: "Mondays only",
        note: "Available for external users on Mondays only"
      }
    },
    {
      name: "Nikon LED Widefield with FRAP",
      description: "Widefield fluorescence microscope equipped with LED illumination and FRAP (Fluorescence Recovery After Photobleaching) capabilities.",
      objectives: ["4×", "10×", "20×", "40×", "60×", "100×"],
      specifications: [
        "LED illumination for consistent light output",
        "FRAP module for protein dynamics studies",
        "Multiple filter cubes for various fluorophores",
        "High-sensitivity camera for low-light imaging",
        "Temperature and CO₂ control for live-cell work"
      ],
      image: nikonLedImage,
      facultyIncharge: {
        name: "Prof. Shovamayee Maharana",
        website: "https://mcb.iisc.ac.in/research-single/shovamayee-maharana"
      },
      limitedAccess: {
        days: "Thursdays only",
        note: "Available for booking on Thursdays only"
      }
    }
  ];

  const renderEquipmentCard = (item: EquipmentItem, index: number) => {
    const isUnderService = serviceStatus[item.name] || false;

    return (
      <Card 
        key={index} 
        className={`border hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fade-in ${isUnderService ? 'opacity-60' : ''}`}
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Microscope className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-xl mb-2">{item.name}</CardTitle>
              {isUnderService && (
                <div className="flex items-center gap-2 mb-2 text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm font-semibold">Under Service</span>
                </div>
              )}
              {item.limitedAccess && (
                <Badge variant="secondary" className="mb-2">
                  {item.limitedAccess.days}
                </Badge>
              )}
              {item.facultyIncharge && (
                <div className="mb-2">
                  {Array.isArray(item.facultyIncharge) ? (
                    <div className="text-sm space-y-1">
                      <span className="text-muted-foreground">Faculty In-charge:</span>
                      {item.facultyIncharge.map((faculty, idx) => (
                        <div key={idx}>
                          <a 
                            href={faculty.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline inline-flex items-center gap-1"
                          >
                            {faculty.name}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <a 
                      href={item.facultyIncharge.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Faculty In-charge: {item.facultyIncharge.name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
              <p className="text-sm text-muted-foreground">{item.description}</p>
              {item.limitedAccess && (
                <p className="text-xs text-muted-foreground mt-2 italic">{item.limitedAccess.note}</p>
              )}
            </div>
          </div>
          {item.image && (
            <div className="mt-4">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-sm mb-2 text-foreground">Available Objectives:</h4>
              <div className="flex flex-wrap gap-2">
                {item.objectives.map((obj, idx) => (
                  <span key={idx} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                    {obj}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-2 text-foreground">Key Features:</h4>
              <ul className="space-y-1">
                {item.specifications.map((spec, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section id="equipment" className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Microscopy Systems
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            State-of-the-art imaging systems equipped with advanced optics and detection technologies for comprehensive biological research.
          </p>
        </div>

        {/* Facility Equipment */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-foreground">Core Facility Equipment</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {facilityEquipment.map((item, index) => renderEquipmentCard(item, index))}
          </div>
        </div>

        {/* Limited Access Equipment */}
        <div>
          <h3 className="text-2xl font-bold mb-2 text-foreground">Partner Faculty Equipment</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
            The following microscopes are managed by partner faculty and available for booking on specific days.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {limitedAccessEquipment.map((item, index) => renderEquipmentCard(item, index))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Equipment;
