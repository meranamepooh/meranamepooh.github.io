import { Microscope, Users, Lightbulb, Award } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const About = () => {
  const features = [
    {
      icon: Microscope,
      title: "Advanced Equipment",
      description: "State-of-the-art confocal microscopy systems with multi-channel imaging capabilities"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Dedicated team of specialists providing training and technical assistance"
    },
    {
      icon: Lightbulb,
      title: "Research Excellence",
      description: "Supporting groundbreaking research across biological sciences"
    },
    {
      icon: Award,
      title: "Quality Standards",
      description: "Maintaining highest standards in imaging protocols and data quality"
    }
  ];

  return (
    <section id="about" className="py-16 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            About
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The Confocal Microscopy Facility at IISc provides cutting-edge imaging technology and expertise to support research across biological sciences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fade-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6">
                <div className="mb-4">
                  <div className="inline-flex p-3 rounded-lg bg-primary/10">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-lg border bg-card animate-fade-in" style={{ animationDelay: '400ms' }}>
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">Our Mission</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The Confocal Microscopy Facility, open to all investigators, provides equipment and training dedicated to high-resolution imaging in the life sciences. The facility includes advanced confocal laser scanning microscopes and spinning disk systems. Our dedicated team ensures optimal facility operations and provides comprehensive training and technical support to researchers.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
