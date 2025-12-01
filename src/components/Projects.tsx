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
    <section id="projects" className="relative py-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 glow-text-magenta animate-fade-in">
            Creative Portfolio
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Explore my journey through 3D design, animation, gaming, and blockchain innovation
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
              className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/30 cursor-pointer hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                
                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Category badge */}
                <Badge className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm border border-primary/50 shadow-lg shadow-primary/50">
                  {project.category}
                </Badge>

                {/* Hover overlay with quick info */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 p-6 text-center">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <ExternalLink className="w-12 h-12 text-primary mb-3 mx-auto drop-shadow-lg" />
                    <p className="text-sm font-medium text-foreground drop-shadow-lg">Click to explore</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1.5 bg-primary/10 text-primary rounded-full border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs px-3 py-1.5 text-muted-foreground">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <p className="text-muted-foreground text-lg">No projects found in this category</p>
          </div>
        )}

        {/* Enhanced Project Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-primary/20">
            {selectedProject && (
              <div className="space-y-6 animate-fade-in">
                <DialogHeader>
                  <DialogTitle className="text-4xl font-bold glow-text-magenta">
                    {selectedProject.title}
                  </DialogTitle>
                  <Badge className="w-fit mt-2 bg-primary/90">
                    {selectedProject.category}
                  </Badge>
                </DialogHeader>
                
                <div className="space-y-8">
                  {/* Large feature image */}
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-primary/20 shadow-2xl shadow-primary/20">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                  </div>

                  {/* Description */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      About This Project
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  {/* Tools grid */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      Tools & Technologies
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {selectedProject.tools.map((tool: string, i: number) => (
                        <div
                          key={i}
                          className="flex items-center justify-center p-3 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 hover:border-primary/40 transition-all"
                        >
                          <span className="text-sm font-medium text-center">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      Skills Showcased
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tags.map((tag: string, i: number) => (
                        <Badge 
                          key={i} 
                          className="px-4 py-2 text-sm bg-secondary/50 hover:bg-secondary border border-secondary/50"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-all"
                    asChild
                  >
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-5 w-5" />
                      View Full Project on Behance
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
