import { Briefcase, Trophy, Palette, Code, Zap, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";
import { Badge } from "@/components/ui/badge";

const Timeline = () => {
  const experiences = [
    {
      year: "2025",
      title: "Abu Dhabi FC 25 Championship",
      category: "Gaming",
      description: "Secured 2nd place in the prestigious Abu Dhabi FC 25 tournament, competing against top-tier players in the region.",
      icon: <Trophy className="w-5 h-5" />,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
    },
    {
      year: "2024-2025",
      title: "Truthless Tavern Launch",
      category: "Content Creation",
      description: "Founded and launched YouTube channel featuring dark comedy storytelling with neon-drenched animations, character design, and voice-over work.",
      icon: <Rocket className="w-5 h-5" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/30",
    },
    {
      year: "2024",
      title: "Division 1 Elite Achievement",
      category: "Gaming",
      description: "Reached and maintained Division 1 Elite status (Top 1%) in EA Sports FC, demonstrating consistent high-level competitive performance.",
      icon: <Trophy className="w-5 h-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
    },
    {
      year: "2023-2024",
      title: "Blockchain & Crypto Development",
      category: "Development",
      description: "Specialized in blockchain development, smart contracts, and crypto dashboard creation using modern Web3 technologies and AI integration.",
      icon: <Code className="w-5 h-5" />,
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/30",
    },
    {
      year: "2023",
      title: "3D Character Design Mastery",
      category: "Design",
      description: "Developed expertise in cyberpunk-inspired 3D character modeling, detailed texturing, lighting, and rendering using Blender and Cinema 4D.",
      icon: <Palette className="w-5 h-5" />,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
    },
    {
      year: "2022-2023",
      title: "Freelance Multi-Discipline Creator",
      category: "Freelance",
      description: "Established freelance business offering animation, voice-over, brand design, and digital marketing services for tech and gaming clients.",
      icon: <Briefcase className="w-5 h-5" />,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
    },
    {
      year: "2022",
      title: "Professional Gaming Career Start",
      category: "Gaming",
      description: "Began competitive gaming journey in EA Sports franchise, achieving consistent top-tier rankings and tournament placements.",
      icon: <Zap className="w-5 h-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
    },
    {
      year: "2021-2022",
      title: "Animation & Motion Design",
      category: "Design",
      description: "Mastered character animation and motion design using Adobe After Effects and Premiere Pro for storytelling and content creation.",
      icon: <Palette className="w-5 h-5" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/30",
    },
  ];

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case "Gaming":
        return "bg-primary/20 text-primary border-primary/30";
      case "Design":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Development":
        return "bg-accent/20 text-accent border-accent/30";
      case "Content Creation":
        return "bg-secondary/20 text-secondary border-secondary/30";
      case "Freelance":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      default:
        return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  return (
    <section id="timeline" className="relative py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
              Professional Journey
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Career milestones and achievements across gaming, design, and development
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-30" />

            {/* Timeline Items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-4 md:gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full ${exp.bgColor} ${exp.borderColor} border-2 -translate-x-1/2 z-10`}
                  />

                  {/* Year Badge */}
                  <div className="hidden md:block md:w-1/2">
                    {index % 2 === 0 && (
                      <div className="text-right pr-8">
                        <Badge
                          variant="outline"
                          className="text-lg px-4 py-1 bg-card border-border"
                        >
                          {exp.year}
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className="ml-16 md:ml-0 md:w-1/2">
                    <ScrollReveal delay={index * 150} direction={index % 2 === 0 ? "left" : "right"}>
                    <Card
                      className={`p-6 bg-card border-border hover:${exp.borderColor} transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group`}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`p-2 rounded-lg ${exp.bgColor} ${exp.color}`}>
                          {exp.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                              {exp.title}
                            </h3>
                            <Badge
                              variant="outline"
                              className={`text-xs ${getCategoryBadgeColor(exp.category)}`}
                            >
                              {exp.category}
                            </Badge>
                          </div>
                          <Badge
                            variant="outline"
                            className="mb-3 md:hidden bg-card border-border"
                          >
                            {exp.year}
                          </Badge>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                    </ScrollReveal>
                  </div>

                  {/* Year Badge (right side) */}
                  <div className="hidden md:block md:w-1/2">
                    {index % 2 !== 0 && (
                      <div className="pl-8">
                        <Badge
                          variant="outline"
                          className="text-lg px-4 py-1 bg-card border-border"
                        >
                          {exp.year}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            <Card className="p-4 text-center bg-card border-border hover:border-primary/50 transition-colors">
              <p className="text-2xl font-bold text-primary">4+</p>
              <p className="text-xs text-muted-foreground">Years Experience</p>
            </Card>
            <Card className="p-4 text-center bg-card border-border hover:border-secondary/50 transition-colors">
              <p className="text-2xl font-bold text-secondary">50+</p>
              <p className="text-xs text-muted-foreground">Projects Completed</p>
            </Card>
            <Card className="p-4 text-center bg-card border-border hover:border-accent/50 transition-colors">
              <p className="text-2xl font-bold text-accent">8</p>
              <p className="text-xs text-muted-foreground">Major Milestones</p>
            </Card>
            <Card className="p-4 text-center bg-card border-border hover:border-yellow-500/50 transition-colors">
              <p className="text-2xl font-bold text-yellow-500">Top 1%</p>
              <p className="text-xs text-muted-foreground">Gaming Rank</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
