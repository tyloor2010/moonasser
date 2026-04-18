import { useState } from "react";
import { ExternalLink, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "./ScrollReveal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import truthlessTavern from "@/assets/projects/truthless-tavern.jpg";
import logoDesign from "@/assets/projects/logo-design.jpg";
import character3d from "@/assets/projects/3d-character.jpg";
import siderDevImg from "@/assets/projects/sider-dev-cinematic.jpg";
import vitaringImg from "@/assets/projects/vitaring-cinematic.jpg";
import visionioImg from "@/assets/projects/visionio-cinematic.jpg";
import betweenPolarsImg from "@/assets/projects/between-polars-cinematic.jpg";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      title: "Sider Dev",
      category: "Web App",
      description: "AI-powered development assistant platform",
      detailedDescription: "A cutting-edge development platform leveraging AI to accelerate coding workflows, featuring intelligent code suggestions and project scaffolding.",
      image: aiProject,
      tags: ["AI", "Web App", "Development"],
      tools: ["React", "TypeScript", "AI Integration"],
      link: "https://siderdev.lovable.app/",
    },
    {
      title: "Between the Polars",
      category: "Web App",
      description: "Interactive storytelling and exploration platform",
      detailedDescription: "An immersive web experience that blends narrative storytelling with interactive exploration, creating a unique digital journey between contrasting perspectives.",
      image: animationWork,
      tags: ["Storytelling", "Interactive", "Web Design"],
      tools: ["React", "TypeScript", "Animation"],
      link: "https://betweenthepolars.lovable.app/",
    },
    {
      title: "VitaRing",
      category: "Health Tech",
      description: "Health and wellness tracking application",
      detailedDescription: "A comprehensive health tracking platform that monitors wellness metrics, providing insights and recommendations for a healthier lifestyle.",
      image: marketing,
      tags: ["Health", "Tracking", "Wellness"],
      tools: ["React", "Data Visualization", "API Integration"],
      link: "https://vitaring.lovable.app/",
    },
    {
      title: "VisionIO Track",
      category: "AI/CV",
      description: "Computer vision and tracking solution",
      detailedDescription: "An advanced computer vision application for object tracking and analysis, powered by AI models for real-time visual intelligence.",
      image: aiProject,
      tags: ["Computer Vision", "AI", "Tracking"],
      tools: ["AI/ML", "React", "Real-time Processing"],
      link: "https://visioniotrack.lovable.app/",
    },
    {
      title: "Truthless Tavern",
      category: "Content",
      description: "Dark comedy YouTube channel with neon-drenched storytelling",
      detailedDescription: "A YouTube channel featuring dark comedy narratives brought to life through animation, character design, and voice acting in a neon-cyberpunk aesthetic.",
      image: truthlessTavern,
      tags: ["Animation", "Content Creation", "Voice Over"],
      tools: ["After Effects", "Blender", "Premiere Pro"],
      link: "https://www.youtube.com/@TruthlessTavern",
    },
    {
      title: "3D Character Design",
      category: "3D Design",
      description: "Cyberpunk-inspired 3D character modeling",
      detailedDescription: "High-quality 3D character models designed for games and animation with advanced rigging, PBR texturing, and optimized topology.",
      image: character3d,
      tags: ["3D Modeling", "Character Design", "Rendering"],
      tools: ["Blender", "ZBrush", "Substance Painter"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "Brand Logo Design",
      category: "Design",
      description: "Modern logo design and brand identity systems",
      detailedDescription: "Complete brand identity packages including logo design, color schemes, typography, and brand guidelines for tech startups and gaming organizations.",
      image: logoDesign,
      tags: ["Graphic Design", "Branding", "Logo Design"],
      tools: ["Illustrator", "Photoshop", "Figma"],
      link: "https://www.behance.net/youssefsalama14",
    },
  ];

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <span
              className="font-handwritten text-2xl md:text-4xl text-primary inline-block mb-2"
              style={{ transform: "rotate(-2deg)" }}
            >
              the creations
            </span>
            <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground leading-[0.85]">
              <span className="block">WORLDS</span>
              <span className="block text-stroke">I'VE</span>
              <span className="block">SHIPPED</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
              Each project is a chapter — a problem solved, a world built, a vision shipped.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 100} direction={index % 3 === 0 ? "left" : index % 3 === 1 ? "up" : "right"}>
              <Card
                className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/20 cursor-pointer hover:-translate-y-2 h-full"
                onClick={() => setSelectedProject(project)}
              >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />
                <Badge className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm border border-primary/50 text-xs">
                  {project.category}
                </Badge>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Globe className="w-10 h-10 text-primary drop-shadow-lg" />
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 bg-primary/10 text-primary/80 rounded-full border border-primary/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-primary/20">
            {selectedProject && (
              <div className="space-y-6">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-bold glow-text">
                    {selectedProject.title}
                  </DialogTitle>
                  <Badge className="w-fit mt-2 bg-primary/90">{selectedProject.category}</Badge>
                </DialogHeader>
                
                <div className="relative aspect-video overflow-hidden rounded-xl border border-primary/20">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg">
                  {selectedProject.detailedDescription}
                </p>

                <div className="flex flex-wrap gap-3">
                  {selectedProject.tools.map((tool: string, i: number) => (
                    <div key={i} className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg text-sm font-medium">
                      {tool}
                    </div>
                  ))}
                </div>

                <Button className="w-full h-12 text-base shadow-lg shadow-primary/20" asChild>
                  <a href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Visit Project
                  </a>
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
