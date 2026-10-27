import { useState } from "react";
import { FlaskConical, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "./ScrollReveal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import siderEduLogo from "@/assets/projects/sideredu-logo.webp";
import mousasatLogo from "@/assets/projects/mousasat-logo.webp";
import realsatprepLogoAsset from "@/assets/projects/realsatprep-logo-yellow.webp.asset.json";
import siderIgcseLogo from "@/assets/projects/siderigcse-logo.webp";
import stemEduLogoAsset from "@/assets/projects/stem-edu-logo.webp.asset.json";
import fireharmonizeAsset from "@/assets/projects/fireharmonize-square.webp.asset.json";
import stemEgyptHubAsset from "@/assets/projects/stem-egypt-hub.webp.asset.json";

import visiontrackAsset from "@/assets/projects/visiontrack-ai-logo.jpg.asset.json";
import visiontrackV2Asset from "@/assets/projects/visiontrack-ai-v2-logo.png.asset.json";





const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      title: "VisionTrack AI",
      category: "AI / Computer Vision",
      description: "Finding missing persons faster, smarter, safer — built for ITC-Egypt 2026.",
      detailedDescription: "VisionTrack AI is my project for the International Telecommunication Conference (ITC-Egypt 2026), hosted by the Air Defence College. It uses AI and computer vision to help find missing persons faster, smarter, and safer — turning camera feeds and data into real leads when every minute matters.",
      image: visiontrackAsset.url,
      imageBg: "bg-black",
      tools: ["AI", "Computer Vision", "Python", "ITC 2026"],
    },
    {
      title: "VisionTrack AI v2",
      category: "AI / Computer Vision",
      description: "Search & Match — the next step for VisionTrack.",
      detailedDescription: "VisionTrack AI v2 is the second generation of my missing-persons search system, upgraded with a Search & Match engine that matches faces and identities across camera feeds in real time — faster results when every second counts.",
      image: visiontrackV2Asset.url,
      imageBg: "bg-black",
      tools: ["AI", "Computer Vision", "Search & Match", "ITC 2026"],
      link: "https://visiontrack2027.lovable.app/",
    },

    {
      title: "SiderEdu",
      category: "EdTech Platform",
      description: "An online learning platform — your next step in learning.",
      detailedDescription: "SiderEdu is an education platform that helps students take their next step in learning. I designed and built the full experience — clean pages, clear navigation, and a look that makes studying feel simple.",
      image: siderEduLogo,
      imageBg: "bg-white",
      link: "https://sideredu.com",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "MouSaSAT",
      category: "EdTech Platform",
      description: "A dedicated SAT preparation website for students aiming high.",
      detailedDescription: "MouSaSAT is a focused SAT prep site — organized content, practice resources, and a straightforward interface so students can find what they need fast and get to studying.",
      image: mousasatLogo,
      imageBg: "bg-black",
      link: "https://mousasat.com",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Real SAT Prep",
      category: "EdTech Platform",
      description: "Real practice, real prep — a hub for serious SAT preparation.",
      detailedDescription: "Real SAT Prep brings practice and preparation together in one place. Built from scratch with a bold, energetic identity that matches how it feels to actually improve your score.",
      image: realsatprepLogoAsset.url,
      imageBg: "bg-white",
      link: "https://realsatprep.com",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Sider IGCSE",
      category: "EdTech Platform",
      description: "An IGCSE learning companion — your next step in learning.",
      detailedDescription: "Sider IGCSE is a friendly learning companion for IGCSE students, with a playful mascot-led design that makes revision feel less like a chore and more like a game.",
      image: siderIgcseLogo,
      imageBg: "bg-white",
      link: "https://siderigcse.lovable.app/",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "STEM Egypt Hub",
      category: "EdTech Platform",
      description: "A STEM learning hub for Egyptian secondary students — lessons, question banks, and e-exams.",
      detailedDescription: "STEM Egypt Hub is an online learning platform for secondary students in Egypt — curriculum-aligned content, video lessons, live classes, a question bank, e-exams, and progress reports for parents.",
      image: stemEgyptHubAsset.url,
      imageBg: "bg-white",
      link: "https://stem-egypt-hub.lovable.app/",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Step Education",
      category: "EdTech Platform",
      description: "Step by step to your future — an education platform for guided learning.",
      detailedDescription: "Step Education is an education platform built around one idea: move forward step by step. I designed and built the experience so learners can follow a clear, simple path — step by step to their future.",
      image: stemEduLogoAsset.url,
      imageBg: "bg-white",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "FireHarmonize",
      category: "Space / Data",
      description: "NASA Space Apps Challenge 2026 — two satellites, one harmonized fire record.",
      detailedDescription: "FireHarmonize is my NASA Space Apps Challenge 2026 project. It transforms authentic MODIS and VIIRS active-fire observations into a transparent, harmonized fire map — two satellites, one common view of fire activity around the planet.",
      image: fireharmonizeAsset.url,
      imageBg: "bg-white",
      link: "https://nasacompetition.lovable.app/",
      tools: ["NASA Space Apps", "MODIS × VIIRS", "Data"],
    },
  ];


  return (
    <section id="projects" className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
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
                className="overflow-hidden bg-card/80 border-border/50 hover:border-primary transition-[transform,border-color,box-shadow] duration-500 group hover:shadow-2xl hover:shadow-primary/20 cursor-pointer hover:-translate-y-2 h-full"
                onClick={() => setSelectedProject(project)}
              >
              <div className={`relative overflow-hidden aspect-square ${project.imageBg ?? ""}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-4 right-4 flex items-center gap-2 px-3.5 py-2 rounded-full bg-primary md:bg-primary/90 md:backdrop-blur-sm text-primary-foreground text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 hover:bg-primary"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Visit site
                  </a>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80 dark:from-background dark:via-background/40 group-hover:opacity-50 transition-opacity duration-500" />

                <Badge className="absolute top-4 right-4 bg-primary md:bg-primary/90 md:backdrop-blur-sm border border-primary/50 text-xs">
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
          <DialogContent aria-describedby={undefined} className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-primary/20">
            {selectedProject && (
              <div className="space-y-6">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-bold glow-text">
                    {selectedProject.title}
                  </DialogTitle>
                  <Badge className="w-fit mt-2 bg-primary/90">{selectedProject.category}</Badge>
                </DialogHeader>

                <div className={`relative aspect-square w-full max-w-md mx-auto overflow-hidden rounded-xl border border-primary/20 ${selectedProject.imageBg ?? ""}`}>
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
