import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Sparkles } from "lucide-react";

const Fluorophores = () => {
  const fluorophores = [
    {
      name: "DAPI / Hoechst",
      category: "Nuclear Stains",
      excitation: "358 nm / 350 nm",
      emission: "461 nm / 461 nm",
      laserLine: "405 nm",
      applications: "DNA staining, nuclear visualization, cell counting",
      reference: "Kapuscinski, J. (1995). DAPI: a DNA-specific fluorescent probe. Biotechnic & Histochemistry, 70(5), 220-233."
    },
    {
      name: "FITC / Alexa Fluor 488",
      category: "Green Fluorophores",
      excitation: "495 nm / 495 nm",
      emission: "519 nm / 519 nm",
      laserLine: "488 nm",
      applications: "Protein labeling, immunofluorescence, live-cell imaging",
      reference: "Haugland, R.P. (2005). The Handbook: A Guide to Fluorescent Probes and Labeling Technologies. Molecular Probes, Invitrogen."
    },
    {
      name: "GFP (Green Fluorescent Protein)",
      category: "Fluorescent Proteins",
      excitation: "488 nm",
      emission: "509 nm",
      laserLine: "488 nm",
      applications: "Live-cell imaging, protein localization, gene expression",
      reference: "Tsien, R.Y. (1998). The green fluorescent protein. Annual Review of Biochemistry, 67, 509-544."
    },
    {
      name: "Rhodamine / TRITC / Alexa Fluor 568",
      category: "Orange/Red Fluorophores",
      excitation: "552 nm / 554 nm / 578 nm",
      emission: "575 nm / 573 nm / 603 nm",
      laserLine: "561 nm",
      applications: "Immunofluorescence, phalloidin-actin labeling, multicolor imaging",
      reference: "Johnson, I.D., & Spence, M.T.Z. (2010). Molecular Probes Handbook, 11th Edition. Life Technologies."
    },
    {
      name: "mCherry / mRFP",
      category: "Fluorescent Proteins",
      excitation: "587 nm / 584 nm",
      emission: "610 nm / 607 nm",
      laserLine: "561 nm",
      applications: "Live-cell imaging, protein tracking, multicolor labeling",
      reference: "Shaner, N.C. et al. (2004). Improved monomeric red fluorescent protein. Nature Biotechnology, 22(12), 1567-1572."
    },
    {
      name: "Cy5 / Alexa Fluor 647",
      category: "Far-Red Fluorophores",
      excitation: "649 nm / 650 nm",
      emission: "670 nm / 665 nm",
      laserLine: "633 nm",
      applications: "Deep-tissue imaging, reduced autofluorescence, multicolor experiments",
      reference: "Mujumdar, R.B. et al. (1993). Cyanine dye labeling reagents. Bioconjugate Chemistry, 4(2), 105-111."
    },
    {
      name: "MitoTracker Red",
      category: "Organelle Stains",
      excitation: "579 nm",
      emission: "599 nm",
      laserLine: "561 nm",
      applications: "Mitochondrial visualization, live-cell imaging, organelle dynamics",
      reference: "Presley, J.F. et al. (1997). ER-to-Golgi transport visualized in living cells. Nature, 389(6646), 81-85."
    },
    {
      name: "LysoTracker Red",
      category: "Organelle Stains",
      excitation: "577 nm",
      emission: "590 nm",
      laserLine: "561 nm",
      applications: "Lysosome and acidic organelle tracking, autophagy studies",
      reference: "Molecular Probes (2004). LysoTracker and LysoSensor Probes. Product Information Sheet, Invitrogen."
    },
    {
      name: "DiI / DiO",
      category: "Membrane Stains",
      excitation: "549 nm / 484 nm",
      emission: "565 nm / 501 nm",
      laserLine: "561 nm / 488 nm",
      applications: "Membrane labeling, cell tracking, lipid visualization",
      reference: "Honig, M.G., & Hume, R.I. (1989). Dil and DiO: versatile fluorescent dyes for neuronal labeling. Trends in Neurosciences, 12(9), 333-341."
    }
  ];

  const laserCompatibility = [
    { laser: "405 nm", fluorophores: "DAPI, Hoechst, Pacific Blue, BFP" },
    { laser: "488 nm", fluorophores: "FITC, Alexa Fluor 488, GFP, EGFP, DiO" },
    { laser: "561 nm", fluorophores: "TRITC, Rhodamine, mCherry, mRFP, Alexa Fluor 568, MitoTracker Red, DiI" },
    { laser: "633 nm", fluorophores: "Cy5, Alexa Fluor 647, APC, far-red proteins" },
  ];

  return (
    <section id="fluorophores" className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Fluorophores & Dyes Guide
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive information on commonly used fluorescent probes, their spectral properties, and optimal laser lines for excitation.
          </p>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Laser Compatibility Quick Reference */}
          <Card className="border-primary/20 bg-primary-light/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Laser Line Compatibility Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {laserCompatibility.map((item, index) => (
                  <div key={index} className="p-4 rounded-lg bg-card border">
                    <div className="font-semibold text-primary mb-2">{item.laser} Laser</div>
                    <div className="text-sm text-muted-foreground">{item.fluorophores}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <strong>Note:</strong> The Leica SP8 FALCON features a white light laser (470-670 nm) enabling excitation of virtually any visible fluorophore.
              </p>
            </CardContent>
          </Card>

          {/* Fluorophore Details */}
          <div className="grid gap-4">
            {fluorophores.map((fluor, index) => (
              <Card key={index} className="border hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg">{fluor.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{fluor.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                        {fluor.laserLine}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-foreground">Excitation (maxima): </span>
                      <span className="text-muted-foreground">{fluor.excitation}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-foreground">Emission (maxima): </span>
                      <span className="text-muted-foreground">{fluor.emission}</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-foreground">Applications: </span>
                    <span className="text-muted-foreground">{fluor.applications}</span>
                  </div>
                  <div className="text-xs text-muted-foreground italic pt-2 border-t">
                    <span className="font-semibold">Reference: </span>
                    {fluor.reference}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Notes */}
          <Card className="border">
            <CardHeader>
              <CardTitle>Important Considerations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                <strong>Spectral Overlap:</strong> When performing multicolor imaging, select fluorophores with minimal spectral overlap to reduce bleed-through. Use spectral unmixing capabilities when needed.
              </p>
              <p>
                <strong>Brightness:</strong> Consider quantum yield and extinction coefficient. Alexa Fluor dyes typically offer superior brightness and photostability compared to traditional dyes.
              </p>
              <p>
                <strong>pH Sensitivity:</strong> Some fluorophores (e.g., fluorescein derivatives) are pH-sensitive. Use pH-insensitive alternatives like Alexa Fluor dyes for quantitative studies.
              </p>
              <p>
                <strong>Photobleaching:</strong> Far-red dyes (Cy5, Alexa 647) generally photobleach faster than green/orange dyes. Use appropriate laser power and antifade reagents.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Fluorophores;
