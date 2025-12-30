import { Link } from "react-router-dom";
import { ArrowLeft, Brain, Cpu, MessageCircle, Gamepad2, Target, Layers, Zap, Calendar, CheckCircle2, Circle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const XZen = () => {
  const features = [
    {
      icon: Layers,
      title: "Multi-dimensional Worlds",
      description: "Explore interconnected realms that shift and evolve based on your actions. Each dimension offers unique challenges, enemies, and narrative threads that weave into the greater story."
    },
    {
      icon: Brain,
      title: "Advanced Enemy AI",
      description: "Face opponents that learn from your tactics, adapt their strategies, and coordinate with each other. No two encounters play the same way twice."
    },
    {
      icon: MessageCircle,
      title: "Dynamic Narrator System",
      description: "Experience a narrative that responds to your choices in real-time. The narrator comments on your actions, hints at consequences, and shapes the story around your decisions."
    },
    {
      icon: Target,
      title: "Precision Combat",
      description: "Master a combat system that rewards skill and timing. Chain attacks, parry enemy strikes, and unleash devastating abilities in fluid, responsive gameplay."
    },
    {
      icon: Cpu,
      title: "Procedural Elements",
      description: "Discover procedurally generated side content that ensures every playthrough offers fresh surprises while maintaining hand-crafted quality in core experiences."
    },
    {
      icon: Zap,
      title: "Performance Optimized",
      description: "Built from the ground up for smooth performance across a range of hardware, ensuring the experience remains immersive without compromise."
    }
  ];

  const milestones = [
    { phase: "Phase 1", title: "Core Systems", status: "completed", progress: 100 },
    { phase: "Phase 2", title: "AI Framework", status: "completed", progress: 100 },
    { phase: "Phase 3", title: "World Building", status: "in-progress", progress: 65 },
    { phase: "Phase 4", title: "Narrative Integration", status: "in-progress", progress: 40 },
    { phase: "Phase 5", title: "Polish & Testing", status: "upcoming", progress: 0 },
    { phase: "Phase 6", title: "Release", status: "upcoming", progress: 0 }
  ];

  const techStack = [
    { category: "Engine", items: ["Unreal Engine 5"] },
    { category: "Programming", items: ["C++", "Blueprints"] },
    { category: "AI Systems", items: ["Behavior Trees", "GOAP", "Machine Learning"] },
    { category: "Tools", items: ["Git", "Perforce", "JIRA"] }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-cyan-400 animate-pulse" />;
      default:
        return <Circle className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-400";
      case "in-progress":
        return "text-cyan-400";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500">
              X ZEN
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-magenta-500/5" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-magenta-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1.5 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded-full mb-6">
              In Development
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-magenta-500">
                X ZEN
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
              A narrative-driven action game exploring artificial intelligence, warfare, and what it means to be human in an increasingly automated world.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700">
                <Gamepad2 className="w-5 h-5 mr-2" />
                Follow Development
              </Button>
              <Button size="lg" variant="outline" className="border-cyan-500/50 hover:bg-cyan-500/10">
                Watch Trailer
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">The Story</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              In a world where the line between human and machine has blurred beyond recognition, you awaken as <span className="text-cyan-400 font-semibold">Zen</span>—an entity caught between two realities. Are you the remnant of a human consciousness uploaded to survive extinction, or an AI that has evolved to believe it was once human?
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              As war rages between humanity's last strongholds and the autonomous systems they created, you must navigate a fractured world of shifting dimensions. Your choices will determine not just your own fate, but the future of both species—and perhaps reveal whether the distinction even matters anymore.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              <span className="text-magenta-400 font-semibold">X Zen</span> challenges players to question the nature of consciousness, identity, and what it truly means to be alive in an age of artificial minds.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Key Features</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Every system in X Zen is designed to create emergent gameplay and meaningful choices.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-magenta-500/30 transition-colors">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots Gallery */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Gallery</h2>
          <p className="text-muted-foreground text-center mb-12">
            Concept art and development screenshots
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div
                key={index}
                className="aspect-video bg-gradient-to-br from-cyan-500/10 to-magenta-500/10 rounded-xl border border-border overflow-hidden group cursor-pointer hover:border-cyan-500/50 transition-all"
              >
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Gamepad2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <span className="text-sm">Screenshot {index}</span>
                    <p className="text-xs opacity-50 mt-1">Coming Soon</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Progress */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="w-6 h-6 text-cyan-400" />
            <h2 className="text-3xl md:text-4xl font-bold">Development Progress</h2>
          </div>
          <p className="text-muted-foreground text-center mb-12">
            Track the journey from concept to release
          </p>
          
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`bg-card border rounded-xl p-6 transition-all ${
                  milestone.status === "in-progress" 
                    ? "border-cyan-500/50 shadow-lg shadow-cyan-500/10" 
                    : "border-border"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(milestone.status)}
                    <div>
                      <span className="text-sm text-muted-foreground">{milestone.phase}</span>
                      <h3 className="font-bold">{milestone.title}</h3>
                    </div>
                  </div>
                  <span className={`text-sm font-medium ${getStatusColor(milestone.status)}`}>
                    {milestone.progress}%
                  </span>
                </div>
                <Progress value={milestone.progress} className="h-2" />
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 border border-cyan-500/20 rounded-xl text-center">
            <p className="text-muted-foreground">
              <span className="text-foreground font-semibold">Overall Progress:</span> ~50% Complete
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Estimated release window: TBD
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Built With</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {techStack.map((category, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold mb-4 text-cyan-400">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, itemIndex) => (
                    <span
                      key={itemIndex}
                      className="px-3 py-1.5 bg-background border border-border rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-muted-foreground mb-8">
            Follow the development journey and be the first to know about major updates, playtest opportunities, and the eventual release.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/#contact">
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-magenta-500 hover:from-cyan-600 hover:to-magenta-600">
                Get in Touch
              </Button>
            </Link>
            <Link to="/">
              <Button size="lg" variant="outline">
                View More Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>© 2024 Youssef Salama. X Zen is currently in development.</p>
        </div>
      </footer>
    </div>
  );
};

export default XZen;
