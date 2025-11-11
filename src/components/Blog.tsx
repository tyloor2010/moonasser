import { Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Blog = () => {
  const blogPosts = [
    {
      title: "The Future of AI in Content Creation",
      excerpt: "Exploring how artificial intelligence is revolutionizing the way we create and consume content...",
      date: "2024-03-15",
      readTime: "5 min read",
      category: "AI & Tech",
    },
    {
      title: "Building Worlds with 3D Technology",
      excerpt: "A deep dive into the process of creating immersive 3D environments and characters...",
      date: "2024-03-10",
      readTime: "7 min read",
      category: "3D Design",
    },
    {
      title: "The Art of Voice Acting",
      excerpt: "Tips and techniques for bringing characters to life through voice performance...",
      date: "2024-03-05",
      readTime: "4 min read",
      category: "Voice Over",
    },
  ];

  return (
    <section id="blog" className="relative py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Latest Insights</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thoughts on technology, creativity, and the future
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-accent transition-all duration-300 group hover:scale-105"
            >
              <div className="mb-4">
                <span className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/20">
                  {post.category}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>

              <p className="text-muted-foreground mb-4">{post.excerpt}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <Button
                variant="ghost"
                className="w-full text-primary hover:bg-primary/10"
              >
                Read More
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
