import { Code, Mic, Palette, Box, Film, Sparkles, TrendingUp, Cpu, Gamepad2, TrendingUpDown, FileText, Bug, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import ScrollReveal from "./ScrollReveal";

const Skills = () => {
  const skills = [
    { icon: <Cpu className="w-8 h-8" />, title: "AI Engineering", description: "Building intelligent systems and blockchain solutions for the future", proficiency: 95, tools: "Solidity, Python, TensorFlow" },
    { icon: <Shield className="w-8 h-8" />, title: "Ethical Hacking", description: "Cybersecurity expertise in penetration testing and security analysis", proficiency: 92, tools: "Kali Linux, Metasploit, Burp Suite" },
    { icon: <TrendingUpDown className="w-8 h-8" />, title: "Crypto Trading & Analysis", description: "Cryptocurrency trading and market analysis expertise", proficiency: 90, tools: "TradingView, DeFi Protocols" },
    { icon: <Gamepad2 className="w-8 h-8" />, title: "EA Sports Player", description: "Professional gaming and competitive esports", proficiency: 98, tools: "EA FC 25, FIFA Series" },
    { icon: <Code className="w-8 h-8" />, title: "Gaming Development", description: "Creating immersive gaming experiences and mechanics", proficiency: 85, tools: "Unity, Unreal Engine" },
    { icon: <Bug className="w-8 h-8" />, title: "Game Testing", description: "Quality assurance and bug detection for gaming experiences", proficiency: 89, tools: "JIRA, TestRail, Bug Tracking" },
    { icon: <FileText className="w-8 h-8" />, title: "SEO Writing", description: "Optimized content writing for search engines and engagement", proficiency: 88, tools: "SEMrush, Ahrefs, WordPress" },
    { icon: <Mic className="w-8 h-8" />, title: "Voice Over", description: "Professional voice acting for games, animations, and content", proficiency: 92, tools: "Adobe Audition, Pro Tools" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "Marketing", description: "Strategic content marketing and brand development", proficiency: 87, tools: "Social Media, Analytics" },
    { icon: <Sparkles className="w-8 h-8" />, title: "Content Creation", description: "Engaging stories and content for digital platforms", proficiency: 93, tools: "Premiere Pro, DaVinci" },
    { icon: <Palette className="w-8 h-8" />, title: "Graphic Design", description: "Visual design and branding for modern projects", proficiency: 90, tools: "Photoshop, Illustrator" },
    { icon: <Box className="w-8 h-8" />, title: "3D Modeling", description: "Creating immersive 3D assets and environments", proficiency: 94, tools: "Blender, ZBrush, Maya" },
    { icon: <Film className="w-8 h-8" />, title: "Animation", description: "Bringing characters and stories to life through motion", proficiency: 91, tools: "After Effects, Blender" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <span
              className="font-handwritten text-2xl md:text-4xl text-primary inline-block mb-2"
              style={{ transform: "rotate(-2deg)" }}
            >
              the arsenal
            </span>
            <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground leading-[0.85]">
              <span className="block">SKILLS</span>
              <span className="block text-stroke">FORGED</span>
              <span className="block">IN CHAOS.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
              A versatile creator with deep expertise across thirteen disciplines.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <ScrollReveal key={index} delay={index * 60} direction={index % 2 === 0 ? "up" : "scale"}>
              <Card className="p-6 bg-card border-border hover:border-primary transition-all duration-300 group hover:scale-105 h-full">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{skill.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{skill.tools}</span>
                    <span className="font-semibold text-primary">{skill.proficiency}%</span>
                  </div>
                  <Progress value={skill.proficiency} className="h-2" />
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
