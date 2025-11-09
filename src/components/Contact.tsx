import { Card, CardContent } from "./ui/card";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get in touch with our facility for inquiries, booking, and training information.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="border bg-card">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-foreground">Location</h4>
                    <p className="text-muted-foreground text-sm">
                      GC02, Divisional Bioimaging Facility<br />
                      Division of Biological Sciences<br />
                      Indian Institute of Science, Bangalore - 560012
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded bg-primary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-foreground">Email</h4>
                    <div className="flex flex-col gap-1">
                      <a href="mailto:confocaliisc@gmail.com" className="text-primary hover:underline text-sm">
              confocaliisc@gmail.com
                      </a>
                      <a href="mailto:bioimaging.bio@iisc.ac.in" className="text-primary hover:underline text-sm">
                        bioimaging.bio@iisc.ac.in
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-foreground">Phone</h4>
                    <a href="tel:+918022933506" className="text-muted-foreground text-sm hover:text-primary">
                      +91 80 2293 3506
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1 text-foreground">Hours</h4>
                    <p className="text-muted-foreground text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Weekends: Closed
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-card">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Quick Links</h3>
              
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start text-left h-auto py-4" asChild>
                  <a href="https://www.iisc.ac.in" target="_blank" rel="noopener noreferrer">
                    <div>
                      <div className="font-semibold">IISc Website</div>
                      <div className="text-sm text-muted-foreground">Visit the main campus website</div>
                    </div>
                  </a>
                </Button>

                <Button variant="outline" className="w-full justify-start text-left h-auto py-4" asChild>
                  <a href="https://bookings-bioif.iisc.ac.in" target="_blank" rel="noopener noreferrer">
                    <div>
                      <div className="font-semibold">Book Equipment</div>
                      <div className="text-sm text-muted-foreground">Schedule your microscopy session</div>
                    </div>
                  </a>
                </Button>

                <Button variant="outline" className="w-full justify-start text-left h-auto py-4" asChild>
                  <a href="#guidelines">
                    <div>
                      <div className="font-semibold">Internal User Guidelines</div>
                      <div className="text-sm text-muted-foreground">Guidelines for IISc users</div>
                    </div>
                  </a>
                </Button>

                <Button variant="outline" className="w-full justify-start text-left h-auto py-4" asChild>
                  <a href="#guidelines">
                    <div>
                      <div className="font-semibold">External User Guidelines</div>
                      <div className="text-sm text-muted-foreground">Guidelines for external users</div>
                    </div>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
