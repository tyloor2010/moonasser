import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Alex Chen",
      role: "Game Developer, Neon Studios",
      content: "Working with Youssef on our gaming content was incredible. His understanding of competitive gaming and ability to create engaging content helped us reach 100K+ views consistently.",
      rating: 5,
      initials: "AC",
    },
    {
      name: "Sarah Mitchell",
      role: "Marketing Director, TechVerse",
      content: "The 3D character designs and animations Youssef created for our campaign were phenomenal. His attention to detail and cyberpunk aesthetic perfectly matched our brand vision.",
      rating: 5,
      initials: "SM",
    },
    {
      name: "David Rodriguez",
      role: "CEO, CryptoFlow",
      content: "His expertise in both blockchain development and visual design is rare. The crypto dashboard he built for us combines functionality with stunning visuals.",
      rating: 5,
      initials: "DR",
    },
    {
      name: "Emily Watson",
      role: "Content Creator",
      content: "Youssef's voice-over work and animation skills brought our YouTube channel to life. Truthless Tavern is a masterclass in dark comedy storytelling.",
      rating: 5,
      initials: "EW",
    },
    {
      name: "Michael Park",
      role: "Esports Team Manager",
      content: "As a top-tier FC 25 player, his competitive insights and gaming content creation skills are unmatched. Proud to have him represent our brand.",
      rating: 5,
      initials: "MP",
    },
    {
      name: "Lisa Anderson",
      role: "Brand Manager, NeoTech",
      content: "The logo design and brand identity he created exceeded our expectations. His modern, tech-forward approach perfectly captured our company's essence.",
      rating: 5,
      initials: "LA",
    },
  ];

  return (
    <section id="testimonials" className="relative py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
            Client Testimonials
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />
              
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="w-12 h-12 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-secondary text-secondary"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
            <p className="text-lg font-semibold mb-2">Ready to work together?</p>
            <p className="text-muted-foreground">
              Join these satisfied clients and bring your project to life
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
