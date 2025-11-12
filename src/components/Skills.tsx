import { Code, Mic, Palette, Box, Film, Sparkles, TrendingUp, Cpu, Gamepad2, TrendingUpDown, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skills = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "AI Engineering",
      description: "Building intelligent systems and blockchain solutions for the future",
    },
    {
      icon: <TrendingUpDown className="w-8 h-8" />,
      title: "Crypto Trading & Analysis",
      description: "Cryptocurrency trading and market analysis expertise",
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "EA Sports Player",
      description: "Professional gaming and competitive esports",
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Gaming Development",
      description: "Creating immersive gaming experiences and mechanics",
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "SEO Writing",
      description: "Optimized content writing for search engines and engagement",
    },
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Voice Over",
      description: "Professional voice acting for games, animations, and content",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Marketing",
      description: "Strategic content marketing and brand development",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Content Creation",
      description: "Engaging stories and content for digital platforms",
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Graphic Design",
      description: "Visual design and branding for modern projects",
    },
    {
      icon: <Box className="w-8 h-8" />,
      title: "3D Modeling",
      description: "Creating immersive 3D assets and environments",
    },
    {
      icon: <Film className="w-8 h-8" />,
      title: "Animation",
      description: "Bringing characters and stories to life through motion",
    },
  ];

  return (
    <section id="about" className="relative py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Skills & Expertise</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A versatile creator with expertise across multiple disciplines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 group hover:scale-105"
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-muted-foreground text-sm">{skill.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
