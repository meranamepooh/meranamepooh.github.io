import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Lightbulb, Zap, Focus, Image, Droplets, ThermometerSun } from "lucide-react";

const MicroscopyInsights = () => {
  const insights = [
    {
      icon: Focus,
      title: "Sample Preparation",
      content: "Proper sample preparation is critical for high-quality imaging. Ensure optimal fixation, mounting medium selection, and coverslip thickness (#1.5 for high-NA objectives). For live-cell imaging, maintain appropriate culture conditions and use phenol red-free media to reduce autofluorescence."
    },
    {
      icon: Lightbulb,
      title: "Photobleaching & Phototoxicity",
      content: "Minimize light exposure to reduce photobleaching and phototoxicity. Use appropriate laser power (typically 1-5% for sensitive samples), reduce pixel dwell time, and consider using antifade reagents. For live cells, limit total light dose and imaging duration."
    },
    {
      icon: Image,
      title: "Resolution & Sampling",
      content: "Follow Nyquist sampling theorem: sample at least 2.3× the resolution limit. For confocal microscopy (~200 nm XY resolution), use pixel sizes of ~80-90 nm. Z-step size should be 0.3-0.5× the axial resolution. Oversample when using deconvolution."
    },
    {
      icon: Zap,
      title: "Optical Aberrations",
      content: "Refractive index mismatch causes spherical aberration in thick samples. Use immersion media matching your sample (oil: 1.518, water: 1.33, glycerol: 1.47). For deep imaging, consider using correction collars or water-immersion objectives."
    },
    {
      icon: Droplets,
      title: "Fluorophore Selection",
      content: "Choose fluorophores with minimal spectral overlap and appropriate brightness for your application. Consider photostability, pH sensitivity, and compatibility with your sample. Match excitation lasers to peak absorption wavelengths for optimal signal."
    },
    {
      icon: ThermometerSun,
      title: "Environmental Control",
      content: "For live-cell imaging, maintain physiological conditions: 37°C, 5% CO₂, and appropriate humidity. Allow samples to equilibrate for at least 30 minutes before imaging. Use stage-top incubators or environmental chambers for long-term experiments."
    }
  ];

  const microscopyTypes = [
    {
      title: "Widefield vs Confocal Microscopy",
      description: "Widefield microscopy illuminates the entire field of view simultaneously, capturing all focal planes including out-of-focus light. Confocal microscopy uses point scanning with a pinhole to reject out-of-focus light, providing optical sectioning capability and improved resolution particularly in the Z-axis."
    },
    {
      title: "Camera vs Detector-Based Systems",
      description: "Camera-based systems (sCMOS, EMCCD) capture entire fields simultaneously, enabling fast acquisition speeds ideal for dynamic processes. Detector-based systems (PMT, HyD) use point detection with scanning, offering superior sensitivity and photon counting capabilities, particularly suited for weak signals."
    },
    {
      title: "Point Scanning vs Spinning Disk",
      description: "Point scanning confocal (like LSM 880) uses a single focused laser spot scanned across the sample, offering flexibility and high sensitivity. Spinning disk confocal (like Dragonfly) uses thousands of pinholes simultaneously, enabling much faster acquisition with reduced phototoxicity for live-cell imaging."
    }
  ];

  const advancements = [
    {
      title: "Super-Resolution: STED Microscopy",
      description: "Stimulated Emission Depletion (STED) microscopy uses a depletion laser to create a sub-diffraction excitation spot, achieving resolutions down to ~20-50 nm. Excellent for nanoscale structures like synaptic proteins and cytoskeletal organization in fixed and live cells."
    },
    {
      title: "Super-Resolution: SIM-Based Systems",
      description: "Structured Illumination Microscopy (SIM) uses patterned light to extract high-frequency information, doubling resolution to ~100-120 nm. Lattice SIM² technology offers even gentler, faster super-resolution imaging ideal for live-cell applications with minimal phototoxicity."
    },
    {
      title: "Adaptive Optics",
      description: "Corrects optical aberrations in real-time using deformable mirrors, improving image quality in thick specimens. Particularly useful for deep tissue imaging and clearing methods."
    },
    {
      title: "Light-Sheet Microscopy",
      description: "Illuminates samples from the side with a thin sheet of light, reducing photobleaching and phototoxicity while enabling fast 3D imaging of large specimens like embryos and organoids."
    },
    {
      title: "Expansion Microscopy",
      description: "Physically expands specimens using swellable polymers, effectively increasing resolution on conventional microscopes. Enables nanoscale imaging with standard equipment."
    },
    {
      title: "AI-Powered Image Analysis",
      description: "Machine learning and deep learning algorithms enhance image quality, enable automated segmentation, and extract quantitative data from complex datasets faster than traditional methods."
    }
  ];

  return (
    <section id="insights" className="py-16 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Microscopy Insights & Best Practices
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Essential considerations for optimal imaging results and emerging technologies advancing the field of biological microscopy.
          </p>
        </div>

        <div className="max-w-7xl mx-auto space-y-12">
          {/* Microscopy Types */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Understanding Microscopy Systems</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {microscopyTypes.map((type, index) => (
                <Card key={index} className="border hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{type.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {type.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Best Practices */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Imaging Best Practices</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {insights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <Card key={index} className="border hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-accent/10">
                          <Icon className="h-5 w-5 text-accent" />
                        </div>
                        <CardTitle className="text-lg">{insight.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {insight.content}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Advancements */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Recent Advancements in Microscopy</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {advancements.map((advancement, index) => (
                <Card key={index} className="border hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{advancement.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {advancement.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MicroscopyInsights;
