import { Link } from "react-router-dom";
import { Gamepad2, Brain, Cpu, Sparkles, Zap, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  const techStack = [
    "Unity & Unreal Engine",
    "C# & C++",
    "Gameplay AI",
    "Behavior Trees",
    "Procedural Generation",
    "Performance Optimization"
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background/50">
      <div className="max-w-6xl mx-auto">
        {/* Introduction */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500">Youssef Salama</span> 👋
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            I'm a <span className="text-cyan-400 font-semibold">game developer</span> and <span className="text-magenta-400 font-semibold">AI architect</span> passionate about creating immersive gaming experiences that push the boundaries of interactive entertainment.
          </p>
        </div>

        {/* Journey Description */}
        <div className="mb-16">
          <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto text-center">
            My journey in game development is driven by a fascination with artificial intelligence and its potential to create truly dynamic, responsive game worlds. I specialize in building intelligent systems—from adaptive enemy AI to procedural generation engines—that make games feel alive and unpredictable.
          </p>
        </div>

        {/* What Sets Me Apart */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 border border-cyan-500/20 rounded-2xl p-8 mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <h3 className="text-2xl font-bold">What Sets Me Apart</h3>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I don't just code games; I <span className="text-foreground font-semibold">architect experiences</span>. Every project I work on is an opportunity to explore new ways of blending technology, storytelling, and player agency. Whether it's developing complex AI behaviors, designing intricate game systems, or crafting narrative experiences, I approach each challenge with creativity and technical precision.
          </p>
        </div>

        {/* Current Projects - X Zen Feature */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Gamepad2 className="w-6 h-6 text-magenta-400" />
            <h3 className="text-2xl font-bold">Current Projects</h3>
          </div>
          
          <div className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-magenta-500/10 to-transparent rounded-tr-full" />
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded-full">Flagship Project</span>
              </div>
              <h4 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500">X Zen</h4>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                A narrative-driven action game that explores themes of artificial intelligence, warfare, and what it means to be human in an increasingly automated world.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl">
                  <Cpu className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold mb-1">Multi-dimensional Worlds</h5>
                    <p className="text-sm text-muted-foreground">Complex interconnected environments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl">
                  <Brain className="w-5 h-5 text-magenta-400 mt-1 flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold mb-1">Advanced Enemy AI</h5>
                    <p className="text-sm text-muted-foreground">Intelligent, adaptive opponents</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-background/50 rounded-xl">
                  <MessageCircle className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <div>
                    <h5 className="font-semibold mb-1">Dynamic Narrator</h5>
                    <p className="text-sm text-muted-foreground">Adapts to player choices</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <Link to="/x-zen">
                  <Button variant="outline" className="border-cyan-500/50 hover:bg-cyan-500/10 group">
                    Learn More About X Zen
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          <p className="text-center text-muted-foreground mt-6">
            Beyond X Zen, I'm constantly experimenting with new AI techniques, building reusable frameworks, and pushing myself to learn and grow as a developer.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Zap className="w-6 h-6 text-cyan-400" />
            <h3 className="text-2xl font-bold">My Tech Stack</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 border border-cyan-500/20 rounded-full text-foreground font-medium hover:from-cyan-500/20 hover:to-magenta-500/20 hover:border-cyan-500/40 transition-all duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Philosophy Quote */}
        <div className="mb-16">
          <blockquote className="text-center max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl italic text-muted-foreground leading-relaxed">
              "Games are not just entertainment—they're interactive experiences that challenge, inspire, and connect us. I don't just build games; I <span className="text-cyan-400">architect worlds</span> where technology and creativity converge."
            </p>
          </blockquote>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-cyan-500/5 to-magenta-500/5 border border-border rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">Let's Build Something Amazing</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I'm always interested in collaborating on innovative projects, discussing game AI, or connecting with fellow developers and creators. Whether you're looking for a developer, want to discuss ideas, or just want to chat about games—let's connect!
          </p>
          <p className="text-lg">
            📬 <a href="#contact" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium">Get in touch</a> through any of my social channels or drop me a message!
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
