import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";
import satCover from "@/assets/designs/design-460.webp.asset.json";
import essayCover from "@/assets/designs/design-462.webp.asset.json";

export const STORE_URL = "https://moonasser.gumroad.com/";

const products = [
  { title: "How to Get 1300+ on the SAT", blurb: "Worked examples, Desmos tricks and an eight-week plan.", tag: "SAT Guide", url: "https://moonasser.gumroad.com/l/upechg", image: satCover.url },
  { title: "How to Write a Perfect Essay", blurb: "A fully annotated essay, templates, worksheets and a one-page checklist.", tag: "Writing Guide", url: "https://moonasser.gumroad.com/l/ztinid", image: essayCover.url },
];

const Store = () => (
  <section id="store" className="relative scroll-mt-20 border-b border-border py-16 md:py-24">
    <div className="container mx-auto px-5">
      <ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
          <div>
            <span className="mb-3 block font-handwritten text-2xl text-primary md:text-3xl">made by me, ready for you</span>
            <h2 className="font-display text-5xl leading-none tracking-normal text-foreground sm:text-7xl">THE <span className="text-primary">STORE.</span></h2>
          </div>
          <div className="max-w-xs text-right">
            <p className="text-sm text-muted-foreground">Digital guides and products, delivered instantly through Gumroad.</p>
            <p className="mt-3 font-mono-tech text-xs text-muted-foreground">MN / DIGITAL PRODUCTS</p>
          </div>
        </div>
      </ScrollReveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {products.map((p, i) => (
          <ScrollReveal key={p.title}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block border border-border bg-card transition-colors hover:border-primary">
              <div className="aspect-video overflow-hidden bg-muted/30">
                <img src={p.image} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <span className="font-mono-tech text-xs text-primary">{String(i + 1).padStart(2, "0")} · {p.tag}</span>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
            </a>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <Button size="lg" asChild>
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer"><ShoppingBag />Visit my Gumroad store</a>
        </Button>
        <span className="font-handwritten text-xl text-muted-foreground">Handmade by me</span>
      </div>
    </div>
  </section>
);

export default Store;
