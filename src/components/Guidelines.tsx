import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Download, FileText } from "lucide-react";
import { Button } from "./ui/button";

const Guidelines = () => {
  return (
    <section id="guidelines" className="py-16 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Facility Guidelines
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Important guidelines and procedures for using the Divisional Bioimaging Facility
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Internal Users */}
          <Card className="border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                Internal Users (IISc)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Guidelines for IISc faculty, staff, and students using the bioimaging facility.
              </p>
              
              <div className="bg-muted/50 rounded-lg p-4 space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Pricing (per 1.5 hr slot):</p>
                  <p className="text-muted-foreground">₹500/-</p>
                </div>
                
                <div>
                  <p className="font-semibold text-foreground mb-1">Key Points:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Advance booking through the online portal</li>
                    <li>Mandatory training before equipment use</li>
                    <li>Slot duration: 1.5 hours</li>
                    <li>Booking up to 1 week in advance</li>
                    <li>Cancellation policy applies</li>
                  </ul>
                </div>
              </div>

              <Button variant="outline" className="w-full" asChild>
                <a href="/User_Form_Internal.pdf" download>
                  <Download className="h-4 w-4 mr-2" />
                  Download Internal User Form
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* External Users */}
          <Card className="border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                External Users
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Guidelines for academic institutions and corporate users from outside IISc.
              </p>
              
              <div className="bg-muted/50 rounded-lg p-4 space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Pricing (per 1.5 hr slot):</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Academic: ₹3,540/- (incl. 18% GST)</li>
                    <li>• Corporate: ₹11,800/- (incl. 18% GST)</li>
                  </ul>
                </div>
                
                <div>
                  <p className="font-semibold text-foreground mb-1">Requirements:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>GST Number mandatory</li>
                    <li>PI/HOD signed booking form</li>
                    <li>Payment screenshot required</li>
                    <li>Advance booking only</li>
                  </ul>
                </div>
              </div>

              <Button variant="outline" className="w-full" asChild>
                <a href="/User_Form_External.pdf" download>
                  <Download className="h-4 w-4 mr-2" />
                  Download External User Form
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* General Guidelines */}
        <Card className="mt-8 max-w-6xl mx-auto border bg-card">
          <CardHeader>
            <CardTitle>General Working Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Booking Process</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Send booking request to <a href="mailto:confocaliisc@gmail.com" className="text-primary hover:underline">confocaliisc@gmail.com</a></li>
                    <li>• Receive and complete the booking form</li>
                    <li>• Submit duly signed form before slot confirmation</li>
                    <li>• Advance booking up to 1 week permitted</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Slot Allocation</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Maximum 2 slots/week for fixed samples</li>
                    <li>• Maximum 3 slots/week for live imaging</li>
                    <li>• Available: Monday to Friday (except holidays)</li>
                    <li>• Time slots: 10:30 AM - 12:00 PM, 12:00 PM - 1:30 PM, 3:00 PM - 4:30 PM</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Cancellation Policy</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Must inform at least 1 day in advance via email</li>
                    <li>• Frequent cancellations not acceptable</li>
                    <li>• 3 successive cancellations = 30-day slot ban</li>
                    <li>• 15+ minutes late without notice = automatic cancellation</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Contact Information</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Email: <a href="mailto:confocaliisc@gmail.com" className="text-primary hover:underline">confocaliisc@gmail.com</a></li>
                    <li>• Email: <a href="mailto:bioimaging.bio@iisc.ac.in" className="text-primary hover:underline">bioimaging.bio@iisc.ac.in</a></li>
                    <li>• Phone: <a href="tel:+918022933506" className="text-primary hover:underline">+91 80 2293 3506</a></li>
                    <li>• Booking Portal: <a href="https://bookings-bioif.iisc.ac.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">bookings-bioif.iisc.ac.in</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Guidelines;