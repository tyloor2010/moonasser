import { Award, Shield, Lock, Key } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "./ScrollReveal";

const Certifications = () => {
  const certifications = [
    {
      icon: <Shield className="w-12 h-12" />,
      name: "CEH",
      fullName: "Certified Ethical Hacker",
      issuer: "EC-Council",
      year: "2023",
      status: "Active",
      color: "text-red-500",
    },
    {
      icon: <Lock className="w-12 h-12" />,
      name: "OSCP",
      fullName: "Offensive Security Certified Professional",
      issuer: "Offensive Security",
      year: "2023",
      status: "Active",
      color: "text-blue-500",
    },
    {
      icon: <Key className="w-12 h-12" />,
      name: "CompTIA Security+",
      fullName: "CompTIA Security+ Certification",
      issuer: "CompTIA",
      year: "2022",
      status: "Active",
      color: "text-green-500",
    },
    {
      icon: <Award className="w-12 h-12" />,
      name: "CISSP",
      fullName: "Certified Information Systems Security Professional",
      issuer: "ISC²",
      year: "2024",
      status: "In Progress",
      color: "text-purple-500",
    },
  ];

  return (
    <section id="certifications" className="relative py-20 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
              Certifications
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Industry-recognized credentials demonstrating expertise in cybersecurity
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <ScrollReveal key={index} delay={index * 100} direction="up">
              <Card
                className="p-6 bg-card border-border hover:border-primary transition-all duration-300 group hover:scale-105 h-full"
              >
                <div className={`${cert.color} mb-4 group-hover:scale-110 transition-transform flex justify-center`}>
                  {cert.icon}
                </div>
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-bold">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground">{cert.fullName}</p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">{cert.issuer}</p>
                    <div className="flex items-center justify-center gap-2">
                      <Badge variant={cert.status === "Active" ? "default" : "secondary"}>
                        {cert.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{cert.year}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
