import { useState } from "react";
import { FlaskConical, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "./ScrollReveal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import siderDevImg from "@/assets/projects/sider-dev-cinematic.jpg";
import vitaringImg from "@/assets/projects/vitaring-cinematic.jpg";
import visionioImg from "@/assets/projects/visionio-cinematic.jpg";
import betweenPolarsImg from "@/assets/projects/between-polars-cinematic.jpg";
import siderEduLogo from "@/assets/projects/sideredu-logo.jpg";
import mousasatLogo from "@/assets/projects/mousasat-logo.png";
import realsatprepLogo from "@/assets/projects/realsatprep-logo.png";
import siderIgcseLogo from "@/assets/projects/siderigcse-logo.png";



const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      title: "SiderEdu",
      category: "EdTech Platform",
      description: "An online learning platform — your next step in learning.",
      detailedDescription: "SiderEdu is an education platform that helps students take their next step in learning. I designed and built the full experience — clean pages, clear navigation, and a look that makes studying feel simple.",
      image: siderEduLogo,
      imageFit: "contain" as const,
      imageBg: "bg-white",
      link: "https://sideredu.com",
      tools: ["React", "Lovable", "Web Platform"],
    },
    {
      title: "MouSaSAT",
      category: "EdTech Platform",
      description: "A dedicated SAT preparation website for students aiming high.",
      detailedDescription: "MouSaSAT is a focused SAT prep site — organized content, practice resources, and a straightforward interface so students can find what they need fast and get to studying.",
      image: mousasatLogo,
      imageFit: "contain" as const,
      imageBg: "bg-black",
      link: "https://mousasat.com",
      tools: ["React", "Lovable", "Web Platform"],
    },
    {
      title: "Real SAT Prep",
      category: "EdTech Platform",
      description: "Real practice, real prep — a hub for serious SAT preparation.",
      detailedDescription: "Real SAT Prep brings practice and preparation together in one place. Built from scratch with a bold, energetic identity that matches how it feels to actually improve your score.",
      image: realsatprepLogo,
      imageFit: "contain" as const,
      imageBg: "bg-white",
      link: "https://realsatprep.com",
      tools: ["React", "Lovable", "Web Platform"],
    },
    {
      title: "Sider IGCSE",
      category: "EdTech Platform",
      description: "An IGCSE learning companion — your next step in learning.",
      detailedDescription: "Sider IGCSE is a friendly learning companion for IGCSE students, with a playful mascot-led design that makes revision feel less like a chore and more like a game.",
      image: siderIgcseLogo,
      imageFit: "contain" as const,
      imageBg: "bg-white",
      link: "https://siderigcse.lovable.app/",
      tools: ["React", "Lovable", "Web Platform"],
    },
    {
      title: "Web Experiments Lab",

      category: "Web Dev",
      description: "A growing collection of small websites and UI experiments built while learning front-end development.",
      detailedDescription: "Instead of following tutorials step by step, I build small experiments — pages, components, and layouts — then break them and rebuild them better. Each one teaches me something new about how the web really works.",
      image: siderDevImg,
      tools: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "AI Playground",
      category: "Artificial Intelligence",
      description: "Hands-on experiments with AI tools and models to understand how intelligent systems actually think.",
      detailedDescription: "I explore AI by doing: testing models, writing prompts, automating small tasks, and studying where AI succeeds and fails. The goal is to understand the technology deeply enough to build useful things with it — not just use it.",
      image: visionioImg,
      tools: ["Python", "AI Models", "Prompt Engineering"],
    },
    {
      title: "Security Sandbox",
      category: "Cybersecurity",
      description: "A safe learning environment for understanding how systems get attacked — and how to defend them.",
      detailedDescription: "Cybersecurity fascinates me because it's a puzzle with real stakes. I practice in legal, controlled environments: learning networking basics, Linux, and how vulnerabilities work — always with the defender's mindset.",
      image: betweenPolarsImg,
      tools: ["Linux", "Networking", "CTF Challenges"],
    },
    {
      title: "Game Prototypes",
      category: "Game Dev",
      description: "Small game prototypes exploring mechanics, logic, and what makes interactive experiences fun.",
      detailedDescription: "Games are where code, design, and storytelling meet. I build small prototypes to learn game loops, physics, and player experience — turning ideas into playable experiments.",
      image: vitaringImg,
      tools: ["Game Logic", "Design", "Prototyping"],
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
              the lab
            </span>
            <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground leading-[0.85]">
              <span className="block">THINGS</span>
              <span className="block text-stroke">I'M</span>
              <span className="block">BUILDING</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
              Every experiment is a lesson — build it, break it, understand it, rebuild it better.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 100} direction={index % 2 === 0 ? "left" : "right"}>
              <Card
                className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/20 cursor-pointer hover:-translate-y-2 h-full"
                onClick={() => setSelectedProject(project)}
              >
              <div className={`relative overflow-hidden aspect-[4/3] ${project.imageBg ?? ""}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"} group-hover:scale-110 transition-transform duration-700`}
                />
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-4 right-4 flex items-center gap-2 px-3.5 py-2 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 hover:bg-primary"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit site
                  </a>
                )}

                {project.imageFit !== "contain" && (
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />
                )}

                <Badge className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm border border-primary/50 text-xs">
                  {project.category}
                </Badge>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <FlaskConical className="w-10 h-10 text-primary drop-shadow-lg" />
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
                  {project.tools.slice(0, 3).map((tag, i) => (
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

                <div className={`relative aspect-video overflow-hidden rounded-xl border border-primary/20 ${selectedProject.imageBg ?? ""}`}>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className={`w-full h-full ${selectedProject.imageFit === "contain" ? "object-contain" : "object-cover"}`}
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

                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors w-fit"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit {selectedProject.title}
                  </a>
                )}
              </div>

            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
