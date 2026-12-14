import { useEffect } from "react";
import { ArrowLeft, BookOpen, Moon, Sun, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import darkBook from "@/assets/dev-field-book-dark-v3.pdf.asset.json";
import lightBook from "@/assets/dev-field-book-light.pdf.asset.json";

const editions = [
  {
    title: "Dark Edition",
    description:
      "The site-style version. Deep navy pages, blue accents, mono code blocks — made for late-night reading.",
    href: darkBook.url,
    icon: Moon,
    tag: "MATCHES THE SITE",
  },
  {
    title: "Light Edition",
    description:
      "The classic version. Clean white pages, easy on the printer — made for desks and notebooks.",
    href: lightBook.url,
    icon: Sun,
    tag: "PRINT FRIENDLY",
  },
];

const Book = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "The Dev Field Book — Mohamed Nasser";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="min-h-svh bg-background">
      <div className="container mx-auto px-5 py-10 md:py-16">
        <Button
          asChild
          variant="ghost"
          className="mb-10 gap-2 text-muted-foreground hover:text-foreground"
        >
          <Link to="/#book">
            <ArrowLeft className="size-4" /> Back to the story
          </Link>
        </Button>

        <header className="mb-14 flex flex-col items-center gap-4 text-center">
          <span className="font-handwritten text-2xl text-primary md:text-3xl">
            80 chapters of practical reference
          </span>
          <h1 className="font-display text-5xl leading-none tracking-normal text-foreground sm:text-7xl">
            THE DEV FIELD BOOK
          </h1>
          <p className="max-w-xl text-muted-foreground">
            Web, robotics, games and AI — every page is something you will
            actually use. Copy the code, print the tables, keep it open while
            you build.
          </p>
          <span className="font-handwritten text-xl text-muted-foreground">
            pick the edition you like
          </span>
        </header>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {editions.map((edition) => (
            <a
              key={edition.title}
              href={edition.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between gap-10 border border-border bg-card p-7 transition-colors duration-300 hover:border-primary sm:p-9"
            >
              <div className="flex items-center justify-between">
                <edition.icon className="size-7 text-primary" />
                <span className="font-mono-tech text-xs text-muted-foreground">
                  {edition.tag}
                </span>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-3xl leading-none tracking-normal text-foreground sm:text-4xl">
                  {edition.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {edition.description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <BookOpen className="size-4" /> Open the book
                <Download className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>

        <p className="mt-14 text-center font-mono-tech text-xs text-muted-foreground">
          By Mohamed Nasser — moonasser.site
        </p>
      </div>
    </main>
  );
};

export default Book;
