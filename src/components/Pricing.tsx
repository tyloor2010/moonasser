import { Check, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Pricing = () => {
  const tiers = [
    {
      name: "Basic",
      price: "$499",
      period: "/project",
      description: "Perfect for small projects and quick deliverables",
      popular: false,
      features: [
        "Logo Design & Branding",
        "Basic 3D Modeling",
        "Voice Over Recording (up to 5 min)",
        "Game Testing (5 hours)",
        "SEO Content Writing (2 articles)",
        "2 Revisions",
        "5 Day Delivery",
      ],
    },
    {
      name: "Professional",
      price: "$1,499",
      period: "/project",
      description: "Ideal for comprehensive projects and professional work",
      popular: true,
      features: [
        "Complete Brand Identity",
        "Advanced 3D Modeling & Texturing",
        "Professional Voice Over (up to 15 min)",
        "Game Testing & QA Report (20 hours)",
        "Smart Contract Development",
        "Animation & Motion Graphics",
        "SEO Content Writing (5 articles)",
        "5 Revisions",
        "3 Day Delivery",
        "Priority Support",
      ],
    },
    {
      name: "Premium",
      price: "$3,999",
      period: "/project",
      description: "Full-scale production with end-to-end development",
      popular: false,
      features: [
        "Everything in Professional",
        "Complete 3D Environment Design",
        "Full Game Development Support",
        "Advanced Blockchain Solutions",
        "Complete Marketing Campaign",
        "Multiple Voice Over Characters",
        "Comprehensive Game Testing (50+ hours)",
        "Video Production & Editing",
        "SEO Strategy & Implementation",
        "Unlimited Revisions",
        "24/7 Support",
        "1 Day Delivery",
      ],
    },
  ];

  return (
    <section id="pricing" className="relative py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Services & Pricing</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the perfect package for your project needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`relative p-6 ${
                tier.popular
                  ? "border-primary shadow-lg scale-105"
                  : "border-border"
              } hover:border-primary transition-all duration-300`}
            >
              {tier.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{tier.name}</CardTitle>
                <CardDescription className="text-sm">{tier.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6">
                <Button
                  className="w-full"
                  variant={tier.popular ? "default" : "outline"}
                  size="lg"
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-12 text-sm">
          All packages include consultation and project planning. Custom packages available upon request.
        </p>
      </div>
    </section>
  );
};

export default Pricing;