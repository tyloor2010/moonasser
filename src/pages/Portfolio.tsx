import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowLeft, Grid3X3, LayoutGrid, Filter, X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import truthlessTavern from "@/assets/projects/truthless-tavern.jpg";
import logoDesign from "@/assets/projects/logo-design.jpg";
import character3d from "@/assets/projects/3d-character.jpg";
import aiProject from "@/assets/projects/ai-project.jpg";
import animationWork from "@/assets/projects/animation-work.jpg";
import marketing from "@/assets/projects/marketing.jpg";

type LayoutType = "grid" | "masonry";

const Portfolio = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [layout, setLayout] = useState<LayoutType>("grid");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [imageLoading, setImageLoading] = useState(true);

  const categories = ["3D Design", "Animation", "Gaming", "Blockchain"];
  const allTags = ["Animation", "Content Creation", "Voice Over", "Branding", "3D Modeling", "Character Design", "Rendering", "AI Engineering", "Blockchain", "Machine Learning", "Motion Design", "Storyboarding", "Gaming", "EA Sports", "Streaming", "Competition", "Graphic Design", "Logo Design"];

  const projects = [
    {
      title: "Truthless Tavern",
      category: "Animation",
      description: "Dark comedy YouTube channel with neon-drenched storytelling and character animations",
      detailedDescription: "A full-fledged YouTube channel featuring dark comedy narratives brought to life through professional animation, character design, and voice acting. Each episode combines storytelling with visual effects in a neon-cyberpunk aesthetic.",
      image: truthlessTavern,
      tags: ["Animation", "Content Creation", "Voice Over", "Branding"],
      tools: ["Adobe After Effects", "Blender", "Adobe Audition", "Premiere Pro"],
      link: "https://www.youtube.com/@TruthlessTavern",
      year: "2024",
    },
    {
      title: "3D Character Design",
      category: "3D Design",
      description: "Cyberpunk-inspired 3D character modeling with detailed textures and lighting",
      detailedDescription: "High-quality 3D character models designed for games and animation projects. Features include advanced rigging, detailed texturing with PBR materials, and optimized topology for real-time rendering.",
      image: character3d,
      tags: ["3D Modeling", "Character Design", "Rendering"],
      tools: ["Blender", "ZBrush", "Substance Painter", "Marmoset Toolbag"],
      link: "https://www.behance.net/youssefsalama14",
      year: "2024",
    },
    {
      title: "AI Engineering Projects",
      category: "Blockchain",
      description: "Neural networks, blockchain development, and intelligent system architecture",
      detailedDescription: "Development of smart contracts and decentralized applications on Ethereum and other blockchains. Includes DeFi protocols, NFT marketplaces, and blockchain-based gaming solutions with AI integration.",
      image: aiProject,
      tags: ["AI Engineering", "Blockchain", "Machine Learning"],
      tools: ["Solidity", "Hardhat", "Python", "TensorFlow", "Web3.js"],
      link: "https://www.behance.net/youssefsalama14",
      year: "2023",
    },
    {
      title: "Animation Sequences",
      category: "Animation",
      description: "Character animation and motion design for storytelling and content",
      detailedDescription: "Professional animation work including character animation, motion graphics, and visual effects for various media projects. Specializing in game cinematics and YouTube content.",
      image: animationWork,
      tags: ["Animation", "Motion Design", "Storyboarding"],
      tools: ["Blender", "After Effects", "Maya", "Cinema 4D"],
      link: "https://www.behance.net/youssefsalama14",
      year: "2024",
    },
    {
      title: "EA FC Pro Gaming",
      category: "Gaming",
      description: "Professional EA Sports gaming with competitive achievements and streaming",
      detailedDescription: "Professional player in EA FC 25 with multiple tournament wins and high-level competitive gameplay. Regular streaming on Twitch with viewer engagement and community building.",
      image: marketing,
      tags: ["Gaming", "EA Sports", "Streaming", "Competition"],
      tools: ["EA FC 25", "OBS Studio", "StreamElements", "Discord"],
      link: "https://www.behance.net/youssefsalama14",
      year: "2024",
    },
    {
      title: "Brand Logo Design",
      category: "3D Design",
      description: "Modern logo design and brand identity systems for tech and gaming",
      detailedDescription: "Complete brand identity packages including logo design, color schemes, typography, and brand guidelines. Specialized in tech startups and gaming organizations.",
      image: logoDesign,
      tags: ["Graphic Design", "Branding", "Logo Design"],
      tools: ["Adobe Illustrator", "Photoshop", "Figma"],
      link: "https://www.behance.net/youssefsalama14",
      year: "2023",
    },
  ];

  const filteredProjects = projects.filter(project => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(project.category);
    const tagMatch = selectedTags.length === 0 || project.tags.some(tag => selectedTags.includes(tag));
    return categoryMatch && tagMatch;
  });

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedTags([]);
  };

  const openLightbox = (index: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLightboxIndex(index);
    setImageLoading(true);
    setLightboxOpen(true);
    setZoom(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoom(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const nextImage = useCallback(() => {
    setLightboxIndex(prev => (prev + 1) % filteredProjects.length);
    setZoom(1);
    setPanPosition({ x: 0, y: 0 });
    setImageLoading(true);
  }, [filteredProjects.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex(prev => (prev - 1 + filteredProjects.length) % filteredProjects.length);
    setZoom(1);
    setPanPosition({ x: 0, y: 0 });
    setImageLoading(true);
  }, [filteredProjects.length]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => {
    setZoom(prev => {
      const newZoom = Math.max(prev - 0.5, 0.5);
      if (newZoom <= 1) setPanPosition({ x: 0, y: 0 });
      return newZoom;
    });
  };

  // Touch/swipe state
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [initialPinchDistance, setInitialPinchDistance] = useState<number | null>(null);
  const [initialZoom, setInitialZoom] = useState<number>(1);
  const [lastTapTime, setLastTapTime] = useState<number>(0);
  
  // Pan/drag state
  const [panPosition, setPanPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [panStart, setPanStart] = useState<{ x: number; y: number } | null>(null);
  const [initialPan, setInitialPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const minSwipeDistance = 50;
  const doubleTapDelay = 300; // ms

  const getDistance = (touches: React.TouchList) => {
    const [touch1, touch2] = [touches[0], touches[1]];
    return Math.hypot(touch2.clientX - touch1.clientX, touch2.clientY - touch1.clientY);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      // Pinch gesture started
      const distance = getDistance(e.touches);
      setInitialPinchDistance(distance);
      setInitialZoom(zoom);
    } else if (e.touches.length === 1) {
      // Check for double-tap
      const currentTime = Date.now();
      if (currentTime - lastTapTime < doubleTapDelay) {
        // Double-tap detected - toggle zoom and reset pan
        setZoom(prev => prev === 1 ? 2 : 1);
        setPanPosition({ x: 0, y: 0 });
        setLastTapTime(0); // Reset to prevent triple-tap
        return;
      }
      setLastTapTime(currentTime);
      
      // If zoomed in, start panning; otherwise, start swipe detection
      if (zoom > 1) {
        setIsPanning(true);
        setPanStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
        setInitialPan({ ...panPosition });
      } else {
        // Swipe gesture started
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
      }
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && initialPinchDistance !== null) {
      // Pinch gesture in progress
      const currentDistance = getDistance(e.touches);
      const scale = currentDistance / initialPinchDistance;
      const newZoom = Math.min(Math.max(initialZoom * scale, 0.5), 3);
      setZoom(newZoom);
    } else if (e.touches.length === 1) {
      if (isPanning && panStart) {
        // Pan gesture in progress
        const deltaX = e.touches[0].clientX - panStart.x;
        const deltaY = e.touches[0].clientY - panStart.y;
        setPanPosition({
          x: initialPan.x + deltaX,
          y: initialPan.y + deltaY
        });
      } else {
        // Swipe gesture in progress
        setTouchEnd(e.targetTouches[0].clientX);
      }
    }
  };

  const onTouchEnd = () => {
    // Reset pinch state
    if (initialPinchDistance !== null) {
      setInitialPinchDistance(null);
      return;
    }
    
    // Reset pan state
    if (isPanning) {
      setIsPanning(false);
      setPanStart(null);
      return;
    }
    
    // Handle swipe
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextImage();
    } else if (isRightSwipe) {
      prevImage();
    }
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          closeLightbox();
          break;
        case "ArrowRight":
          nextImage();
          break;
        case "ArrowLeft":
          prevImage();
          break;
        case "+":
        case "=":
          handleZoomIn();
          break;
        case "-":
          handleZoomOut();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, nextImage, prevImage]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-2xl font-bold glow-text-magenta">Portfolio</h1>
          <div className="w-24" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 glow-text-magenta">
            My Creative Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my complete collection of projects spanning 3D design, animation, gaming, and blockchain innovation
          </p>
        </div>

        {/* Filters & Layout Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Categories
                  {selectedCategories.length > 0 && (
                    <Badge variant="secondary" className="ml-1">{selectedCategories.length}</Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {categories.map(category => (
                  <DropdownMenuCheckboxItem
                    key={category}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={() => toggleCategory(category)}
                  >
                    {category}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Tag Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  Tags
                  {selectedTags.length > 0 && (
                    <Badge variant="secondary" className="ml-1">{selectedTags.length}</Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48 max-h-64 overflow-y-auto">
                {allTags.map(tag => (
                  <DropdownMenuCheckboxItem
                    key={tag}
                    checked={selectedTags.includes(tag)}
                    onCheckedChange={() => toggleTag(tag)}
                  >
                    {tag}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {(selectedCategories.length > 0 || selectedTags.length > 0) && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>

          {/* Layout Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">Layout:</span>
            <Button
              variant={layout === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setLayout("grid")}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={layout === "masonry" ? "default" : "outline"}
              size="icon"
              onClick={() => setLayout("masonry")}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(selectedCategories.length > 0 || selectedTags.length > 0) && (
          <div className="flex flex-wrap gap-2 mb-8">
            {selectedCategories.map(cat => (
              <Badge 
                key={cat} 
                variant="default" 
                className="cursor-pointer hover:bg-primary/80"
                onClick={() => toggleCategory(cat)}
              >
                {cat} ×
              </Badge>
            ))}
            {selectedTags.map(tag => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="cursor-pointer hover:bg-secondary/80"
                onClick={() => toggleTag(tag)}
              >
                {tag} ×
              </Badge>
            ))}
          </div>
        )}

        {/* Results Count */}
        <p className="text-muted-foreground mb-8">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        {/* Projects Grid */}
        <div className={`${
          layout === "masonry" 
            ? "columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6" 
            : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        }`}>
          {filteredProjects.map((project, index) => (
            <Card
              key={index}
              className={`overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/30 cursor-pointer animate-fade-in ${
                layout === "masonry" ? "break-inside-avoid mb-6" : "hover:-translate-y-2"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className={`relative overflow-hidden ${layout === "masonry" ? "aspect-auto" : "aspect-[4/3]"}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-primary/90 backdrop-blur-sm">
                    {project.category}
                  </Badge>
                  <Badge variant="outline" className="bg-background/50 backdrop-blur-sm">
                    {project.year}
                  </Badge>
                </div>

                {/* Lightbox trigger */}
                <button
                  className="absolute top-4 right-4 p-2 bg-background/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background/80"
                  onClick={(e) => openLightbox(index, e)}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <ExternalLink className="w-12 h-12 text-primary drop-shadow-lg" />
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1.5 bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs px-3 py-1.5 text-muted-foreground">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <p className="text-muted-foreground text-lg mb-4">No projects match your filters</p>
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        )}

        {/* Project Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-primary/20">
            {selectedProject && (
              <div className="space-y-6 animate-fade-in">
                <DialogHeader>
                  <DialogTitle className="text-4xl font-bold glow-text-magenta">
                    {selectedProject.title}
                  </DialogTitle>
                  <div className="flex gap-2 mt-2">
                    <Badge className="bg-primary/90">{selectedProject.category}</Badge>
                    <Badge variant="outline">{selectedProject.year}</Badge>
                  </div>
                </DialogHeader>
                
                <div className="space-y-8">
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-primary/20 shadow-2xl shadow-primary/20">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      About This Project
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      Tools & Technologies
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {selectedProject.tools.map((tool: string, i: number) => (
                        <div
                          key={i}
                          className="flex items-center justify-center p-3 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-all"
                        >
                          <span className="text-sm font-medium">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-primary flex items-center gap-2">
                      <span className="w-1 h-6 bg-primary rounded-full" />
                      Skills Showcased
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tags.map((tag: string, i: number) => (
                        <Badge key={i} className="px-4 py-2 text-sm bg-secondary/50 border border-secondary/50">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-all"
                    asChild
                  >
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-5 w-5" />
                      View Full Project
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Full-screen Lightbox */}
        {lightboxOpen && filteredProjects[lightboxIndex] && (
          <div 
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center animate-fade-in"
            onClick={closeLightbox}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 z-10 p-3 bg-card/80 backdrop-blur-sm rounded-full hover:bg-card transition-colors"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation arrows */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-card/80 backdrop-blur-sm rounded-full hover:bg-card transition-colors"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-card/80 backdrop-blur-sm rounded-full hover:bg-card transition-colors"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Zoom controls */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 p-2 bg-card/80 backdrop-blur-sm rounded-full">
              <button
                className="p-2 hover:bg-background/50 rounded-full transition-colors"
                onClick={(e) => { e.stopPropagation(); handleZoomOut(); }}
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <span className="text-sm font-medium px-2">{Math.round(zoom * 100)}%</span>
              <button
                className="p-2 hover:bg-background/50 rounded-full transition-colors"
                onClick={(e) => { e.stopPropagation(); handleZoomIn(); }}
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>

            {/* Image counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full">
              <span className="text-sm font-medium">
                {lightboxIndex + 1} / {filteredProjects.length}
              </span>
            </div>

            {/* Image */}
            <div 
              className="max-w-[90vw] max-h-[60vh] overflow-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Loading skeleton */}
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[60vw] h-[50vh] bg-muted/30 rounded-lg animate-pulse flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                      <span className="text-muted-foreground text-sm">Loading image...</span>
                    </div>
                  </div>
                </div>
              )}
              <img
                src={filteredProjects[lightboxIndex].image}
                alt={filteredProjects[lightboxIndex].title}
                className={`max-w-none transition-opacity duration-300 ${imageLoading ? "opacity-0" : "opacity-100"} ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
                style={{ 
                  transform: `scale(${zoom}) translate(${panPosition.x / zoom}px, ${panPosition.y / zoom}px)`, 
                  transformOrigin: "center center" 
                }}
                onLoad={() => setImageLoading(false)}
              />
            </div>

            {/* Project title */}
            <div className="absolute bottom-44 left-1/2 -translate-x-1/2 z-10 text-center">
              <h3 className="text-2xl font-bold glow-text-magenta">
                {filteredProjects[lightboxIndex].title}
              </h3>
              <p className="text-muted-foreground">
                {filteredProjects[lightboxIndex].category} • {filteredProjects[lightboxIndex].year}
              </p>
            </div>

            {/* Thumbnail strip */}
            <div 
              className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 max-w-[90vw] overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-2 p-2 bg-card/80 backdrop-blur-sm rounded-lg">
                {filteredProjects.map((project, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setLightboxIndex(idx); setZoom(1); setImageLoading(true); }}
                    className={`relative flex-shrink-0 w-16 h-12 rounded-md overflow-hidden transition-all ${
                      idx === lightboxIndex 
                        ? "ring-2 ring-primary scale-105" 
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Portfolio;
