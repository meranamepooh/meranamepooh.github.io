import { Card, CardContent } from "./ui/card";
import { CheckCircle2 } from "lucide-react";

const Services = () => {
  const services = [
    "Multi-channel fluorescence imaging",
    "Live cell imaging and time-lapse studies",
    "3D reconstruction and Z-stack acquisition",
    "Spectral imaging and unmixing",
    "FRAP (Fluorescence Recovery After Photobleaching)",
    "Co-localization analysis",
    "High-resolution imaging of fixed samples",
    "Training and workshop sessions"
  ];

  return (
    <section id="services" className="py-16 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Services and Instruments
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive imaging services and state-of-the-art instrumentation for advanced microscopy research.
          </p>
        </div>

        <Card className="border max-w-4xl mx-auto bg-card">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-base text-foreground">{service}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-lg bg-primary-light/30 border border-primary/20">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Available Laser Lines</h3>
              <p className="text-muted-foreground mb-4">
                Our facility is equipped with the following laser lines for fluorescence imaging:
              </p>
              <div className="flex flex-wrap gap-3 mb-4">
                <span className="px-4 py-2 rounded bg-card text-foreground text-sm font-medium border">405 nm</span>
                <span className="px-4 py-2 rounded bg-card text-foreground text-sm font-medium border">488 nm</span>
                <span className="px-4 py-2 rounded bg-card text-foreground text-sm font-medium border">561 nm</span>
                <span className="px-4 py-2 rounded bg-card text-foreground text-sm font-medium border">633 nm</span>
              </div>
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> The Leica SP8 FALCON system features a white light laser ranging from 470 nm to 670 nm for maximum flexibility in fluorophore selection.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Services;
