import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import truthlessTavern from "@/assets/projects/truthless-tavern.jpg";
import logoDesign from "@/assets/projects/logo-design.jpg";
import character3d from "@/assets/projects/3d-character.jpg";
import aiProject from "@/assets/projects/ai-project.jpg";
import animationWork from "@/assets/projects/animation-work.jpg";
import marketing from "@/assets/projects/marketing.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Truthless Tavern",
      description: "Dark comedy YouTube channel with neon-drenched storytelling and character animations",
      image: truthlessTavern,
      tags: ["Animation", "Content Creation", "Voice Over", "Branding"],
      link: "https://www.youtube.com/@TruthlessTavern",
    },
    {
      title: "3D Character Design",
      description: "Cyberpunk-inspired 3D character modeling with detailed textures and lighting",
      image: character3d,
      tags: ["3D Modeling", "Character Design", "Rendering"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "AI Engineering Projects",
      description: "Neural networks, blockchain development, and intelligent system architecture",
      image: aiProject,
      tags: ["AI Engineering", "Blockchain", "Machine Learning"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "Animation Sequences",
      description: "Character animation and motion design for storytelling and content",
      image: animationWork,
      tags: ["Animation", "Motion Design", "Storyboarding"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "Brand Logo Design",
      description: "Modern logo design and brand identity systems for tech and gaming",
      image: logoDesign,
      tags: ["Graphic Design", "Branding", "Logo Design"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "Marketing & Content",
      description: "Digital marketing graphics and social media content creation",
      image: marketing,
      tags: ["Marketing", "Content Creation", "Social Media"],
      link: "https://www.behance.net/youssefsalama14",
    },
  ];

  return (
    <section id="projects" className="relative py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text-magenta">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of creative work across multiple mediums
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/10"
                  asChild
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    View Project <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
            asChild
          >
            <a href="https://www.behance.net/youssefsalama14" target="_blank" rel="noopener noreferrer">
              View All Projects on Behance
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
