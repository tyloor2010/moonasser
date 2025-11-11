import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Truthless Tavern",
      description: "Dark comedy YouTube channel with neon-drenched storytelling",
      image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/cf44a3215088743.67447f2d80b1c.jpg",
      tags: ["Animation", "Content Creation", "Voice Over"],
      link: "https://www.youtube.com/@TruthlessTavern",
    },
    {
      title: "Brand Logos",
      description: "Professional logo design services for modern brands",
      image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/0e2f57215088743.67447f2d7fe1f.jpg",
      tags: ["Graphic Design", "Branding"],
      link: "https://www.behance.net/youssefsalama14",
    },
    {
      title: "3D Character Models",
      description: "Detailed 3D character design and modeling",
      image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/56f6af215088743.67447f2d80511.jpg",
      tags: ["3D Modeling", "Animation"],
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
