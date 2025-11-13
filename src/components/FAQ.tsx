import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

const FAQ = () => {
  const faqs = [
    {
      question: "What services do you offer?",
      answer: "I specialize in 3D character design and modeling, animation and motion design, voice-over work, gaming content creation, crypto/blockchain development, brand identity and logo design, and digital marketing content. I also provide competitive gaming insights and esports content.",
    },
    {
      question: "What is your typical project turnaround time?",
      answer: "Turnaround times vary by project complexity. Small logo designs typically take 3-5 days, 3D character models take 1-2 weeks, animation projects take 2-4 weeks, and full blockchain/crypto development projects can take 4-8 weeks. Rush delivery is available for an additional fee.",
    },
    {
      question: "How does your pricing work?",
      answer: "Pricing is project-based and depends on scope, complexity, and timeline. I offer free initial consultations to understand your needs and provide detailed quotes. Payment is typically split: 50% upfront to begin work and 50% upon completion. Package deals are available for ongoing content creation.",
    },
    {
      question: "What is your work process?",
      answer: "My process follows these steps: 1) Initial consultation to understand your vision and requirements, 2) Proposal and quote approval, 3) Research and concept development, 4) Draft/prototype creation with client feedback, 5) Revisions (typically 2-3 rounds included), 6) Final delivery with all assets and files, 7) Post-project support for any adjustments.",
    },
    {
      question: "Do you offer revisions?",
      answer: "Yes! All projects include 2-3 rounds of revisions depending on the service. Additional revisions beyond the included amount can be added at a reasonable rate. I want to ensure you're completely satisfied with the final result.",
    },
    {
      question: "What tools and software do you use?",
      answer: "For 3D work I use Blender and Cinema 4D, for animation I use Adobe After Effects and Premiere Pro, for design I use Adobe Illustrator and Photoshop, and for blockchain development I work with Solidity, Web3.js, and various blockchain frameworks. For gaming content, I'm proficient in EA Sports FC series and competitive gaming platforms.",
    },
    {
      question: "Can you work with my existing brand guidelines?",
      answer: "Absolutely! I can adapt my style to match your existing brand identity and guidelines. I'm experienced in working within established brand frameworks while adding creative enhancements that align with your vision.",
    },
    {
      question: "Do you provide ongoing support after project completion?",
      answer: "Yes! All projects include 30 days of post-delivery support for minor adjustments and technical assistance. For ongoing content creation or maintenance, I offer monthly retainer packages with discounted rates.",
    },
    {
      question: "How do we communicate during the project?",
      answer: "I'm flexible with communication methods! We can use email, WhatsApp, Discord, Zoom calls, or whatever works best for you. I provide regular updates and progress reports, and I'm typically available for questions during business hours (UAE time zone).",
    },
    {
      question: "What information do you need to start a project?",
      answer: "To get started, I'll need: project goals and objectives, target audience details, brand guidelines (if any), reference materials or inspiration, preferred timeline and deadline, and budget range. The more details you provide, the better I can tailor the solution to your needs.",
    },
    {
      question: "Do you sign NDAs or work contracts?",
      answer: "Yes, I'm happy to sign Non-Disclosure Agreements and work contracts. I take client confidentiality seriously and can provide standard service agreements or work with your company's legal templates.",
    },
    {
      question: "Can you handle large-scale or enterprise projects?",
      answer: "Yes! I have experience working with both individual clients and larger organizations. For enterprise projects, I can scale resources as needed and work with your team's existing workflows and project management tools.",
    },
  ];

  return (
    <section id="faq" className="relative py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <HelpCircle className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text-magenta">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to know about working with me
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="p-6 md:p-8 bg-card border-border">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>

          <Card className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30 text-center">
            <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
            <p className="text-muted-foreground mb-4">
              Don't hesitate to reach out. I'm here to help!
            </p>
            <a
              href="#contact"
              className="inline-block text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              Get in Touch →
            </a>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
