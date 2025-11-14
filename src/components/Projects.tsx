import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import truthlessTavern from "@/assets/projects/truthless-tavern.jpg";
import logoDesign from "@/assets/projects/logo-design.jpg";
import character3d from "@/assets/projects/3d-character.jpg";
import aiProject from "@/assets/projects/ai-project.jpg";
import animationWork from "@/assets/projects/animation-work.jpg";
import marketing from "@/assets/projects/marketing.jpg";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = ["All", "3D Design", "Animation", "Gaming", "Blockchain"];

  const projects = [
    {
      title: "Truthless Tavern",
      category: "Animation",
      description: "Dark comedy YouTube channel with neon-drenched storytelling and character animations",
      detailedDescription: "A full-fledged YouTube channel featuring dark comedy narratives brought to life through professional animation, character design, and voice acting. Each episode combines storytelling with visual effects in a neon-cyberpunk aesthetic.",
      image: truthlessTavern,
      tags: ["Animation", "Content Creation", "Voice Over", "Branding"],
      tools: ["Adobe After Effects", "Blender", "Adobe Audition", "Premiere Pro"],
      link: "https://www.youtube.com/@TruthlessTavern",
    },
    {
      title: "3D Character Design",
      category: "3D Design",
      description: "Cyberpunk-inspired 3D character modeling with detailed textures and lighting",
      detailedDescription: "High-quality 3D character models designed for games and animation projects. Features include advanced rigging, detailed texturing with PBR materials, and optimized topology for real-time rendering.",
      image: character3d,
      tags: ["3D Modeling", "Character Design", "Rendering"],
      tools: ["Blender", "ZBrush", "Substance Painter", "Marmoset Toolbag"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "AI Engineering Projects",
      category: "Blockchain",
      description: "Neural networks, blockchain development, and intelligent system architecture",
      detailedDescription: "Development of smart contracts and decentralized applications on Ethereum and other blockchains. Includes DeFi protocols, NFT marketplaces, and blockchain-based gaming solutions with AI integration.",
      image: aiProject,
      tags: ["AI Engineering", "Blockchain", "Machine Learning"],
      tools: ["Solidity", "Hardhat", "Python", "TensorFlow", "Web3.js"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "Animation Sequences",
      category: "Animation",
      description: "Character animation and motion design for storytelling and content",
      detailedDescription: "Professional animation work including character animation, motion graphics, and visual effects for various media projects. Specializing in game cinematics and YouTube content.",
      image: animationWork,
      tags: ["Animation", "Motion Design", "Storyboarding"],
      tools: ["Blender", "After Effects", "Maya", "Cinema 4D"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "EA FC Pro Gaming",
      category: "Gaming",
      description: "Professional EA Sports gaming with competitive achievements and streaming",
      detailedDescription: "Professional player in EA FC 25 with multiple tournament wins and high-level competitive gameplay. Regular streaming on Twitch with viewer engagement and community building.",
      image: marketing,
      tags: ["Gaming", "EA Sports", "Streaming", "Competition"],
      tools: ["EA FC 25", "OBS Studio", "StreamElements", "Discord"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "Brand Logo Design",
      category: "3D Design",
      description: "Modern logo design and brand identity systems for tech and gaming",
      detailedDescription: "Complete brand identity packages including logo design, color schemes, typography, and brand guidelines. Specialized in tech startups and gaming organizations.",
      image: logoDesign,
      tags: ["Graphic Design", "Branding", "Logo Design"],
      tools: ["Adobe Illustrator", "Photoshop", "Figma"],
      link: "https://www.behance.net/youssefsalama14",
    },
  ];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="relative py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text-magenta">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of creative work across multiple mediums
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/20 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Badge className="absolute top-4 right-4 bg-primary/90">
                  {project.category}
                </Badge>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button 
                  className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                >
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-bold">{selectedProject.title}</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-primary">
                      {selectedProject.category}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">About This Project</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Tools & Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((tool: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-sm">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Project Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag: string, i: number) => (
                        <Badge key={i} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="w-full"
                    asChild
                  >
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Full Project
                    </a>
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
