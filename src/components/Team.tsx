import { Card, CardContent } from "./ui/card";
import { Mail, Phone, ExternalLink, Linkedin } from "lucide-react";
import kavitaBabuImg from "@/assets/kavita-babu.jpg";
import sachinKotakImg from "@/assets/sachin-kotak.jpg";
import poojaBhadauriaImg from "@/assets/pooja-bhadauria.jpg";
import sachinSwamyImg from "@/assets/sachin-swamy.jpg";

const Team = () => {
  const teamMembers = [
    {
      name: "Prof. Kavita Babu",
      role: "Faculty Convener (CNS)",
      description: "Associate Professor at the Centre for Neuroscience, IISc. Her research focuses on molecular neurobiology and neurogenetics, particularly understanding molecules and mechanisms underlying synaptic function and normal brain function.",
      email: "kavitababu@iisc.ac.in",
      phone: "+91 80 2293 3506",
      website: "http://www.babulab.org/",
      linkedin: "https://www.linkedin.com/in/kavita-babu-062a68",
      education: "PhD in Neuroscience",
      photo: "kavita-babu"
    },
    {
      name: "Prof. Sachin Kotak",
      role: "Faculty Convener (MCB)",
      description: "Associate Professor at the Department of Microbiology and Cell Biology, IISc. His research focuses on understanding the mechanisms of spindle positioning and elongation in animal cells, essential for cell division during embryogenesis and adult life.",
      email: "sachin.kotak@iisc.ac.in",
      phone: "+91 80 2293 3506",
      website: "https://mcb.iisc.ac.in/research-single/sachin-kotak",
      linkedin: "https://in.linkedin.com/in/sachin-kotak-2952095",
      education: "PhD in Cell Biology",
      photo: "sachin-kotak"
    },
    {
      name: "Syama S",
      role: "Technical Assistant",
      description: "Manages equipment maintenance, user training programs, and technical support. Ensures optimal facility operations and instrument performance across all microscopy systems.",
      email: "ssyama@iisc.ac.in",
      phone: "+91 80 2293 3506"
    },
    {
      name: "Pooja Bhadauria",
      role: "Project Associate-I",
      description: "GATE 2024 qualified researcher with BTech and MTech in Biotechnology. Experienced in material engineering applications and passionate about integrating data science with microscopy. Provides technical support to users, assists with sample preparation, conducts imaging sessions, and helps with advanced image analysis.",
      email: "poojab@iisc.ac.in",
      phone: "+91 80 2293 3506",
      linkedin: "https://in.linkedin.com/in/pooja-bhadauria-73a6b3171",
      education: "BTech & MTech in Biotechnology, GATE 2024 Qualified",
      photo: "pooja-bhadauria"
    },
    {
      name: "Sachin S Swamy",
      role: "Project Associate-I",
      description: "Has two plus years of research experience in Cell Biology with expertise in working with Drosophila model. Supports facility operations, assists researchers with optimization of microscopy settings to achieve quality imaging. Provides input with protocol modifications and image analysis.",
      email: "sachings@iisc.ac.in",
      phone: "+91 80 2293 3506",
      linkedin: "https://www.linkedin.com/in/sachin-g-s-b91a77129/",
      education: "MSc in Molecular Biology",
      photo: "sachin-swamy"
    }
  ];

  const photoMap: Record<string, string> = {
    "kavita-babu": kavitaBabuImg,
    "sachin-kotak": sachinKotakImg,
    "pooja-bhadauria": poojaBhadauriaImg,
    "sachin-swamy": sachinSwamyImg
  };

  return (
    <section id="team" className="py-16 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Dedicated experts providing technical support and training for advanced microscopy research.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {teamMembers.map((member, index) => (
            <Card 
              key={index} 
              className="border hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fade-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {member.photo && photoMap[member.photo] ? (
                      <img 
                        src={photoMap[member.photo]} 
                        alt={member.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-semibold text-primary">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold mb-1 text-foreground">{member.name}</h3>
                    <p className="text-primary font-medium mb-1">{member.role}</p>
                    {member.education && (
                      <p className="text-sm text-muted-foreground/80 mb-2 italic">{member.education}</p>
                    )}
                    <p className="text-muted-foreground mb-4 text-sm">{member.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <a href={`mailto:${member.email}`} className="hover:text-primary transition-colors text-muted-foreground">
                          {member.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{member.phone}</span>
                      </div>
                      {member.website && (
                        <div className="flex items-center gap-2 text-sm">
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                          <a 
                            href={member.website} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-primary transition-colors text-muted-foreground inline-flex items-center gap-1"
                          >
                            Lab Website
                          </a>
                        </div>
                      )}
                      {member.linkedin && (
                        <div className="flex items-center gap-2 text-sm">
                          <Linkedin className="h-4 w-4 text-muted-foreground" />
                          <a 
                            href={member.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-primary transition-colors text-muted-foreground inline-flex items-center gap-1"
                          >
                            LinkedIn Profile
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
