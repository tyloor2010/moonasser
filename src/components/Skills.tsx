import { Code, Globe, Brain, Bot, Shield, Gamepad2, Palette, Puzzle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import ScrollReveal from "./ScrollReveal";

const Skills = () => {
  const skills = [
    { icon: <Code className="w-8 h-8" />, title: "Programming", description: "Learning to code by building real things, not just reading theory", proficiency: 80, tools: "Python, JavaScript" },
    { icon: <Globe className="w-8 h-8" />, title: "Web Development", description: "Creating modern, intuitive websites and web experiences", proficiency: 78, tools: "HTML, CSS, React" },
    { icon: <Brain className="w-8 h-8" />, title: "Artificial Intelligence", description: "Exploring how AI works and how it can solve real-world problems", proficiency: 72, tools: "Python, AI Tools, Prompting" },
    { icon: <Shield className="w-8 h-8" />, title: "Cybersecurity", description: "Understanding how systems break — and how to protect them", proficiency: 68, tools: "Linux, Networking Basics" },
    { icon: <Bot className="w-8 h-8" />, title: "Robotics", description: "Where code meets the physical world — sensors, logic, and motion", proficiency: 65, tools: "Arduino, Electronics" },
    { icon: <Gamepad2 className="w-8 h-8" />, title: "Game Development", description: "Building interactive experiences and learning game logic", proficiency: 70, tools: "Game Engines, Logic Design" },
    { icon: <Palette className="w-8 h-8" />, title: "Design & UX", description: "Tech should look modern and feel smooth — not just work", proficiency: 75, tools: "Figma, UI Principles" },
    { icon: <Puzzle className="w-8 h-8" />, title: "Problem Solving", description: "Breaking big challenges into small, solvable pieces", proficiency: 88, tools: "Logic, Experimentation" },
  ];

  return (
    <section id="skills" className="relative py-24 md:py-32">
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
              <span className="block text-stroke">IN</span>
              <span className="block">PROGRESS</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
              Not mastered — growing. Every bar here moves a little further each month.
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
