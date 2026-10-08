import { useRef, useState } from "react";
import { Clapperboard, Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "./ScrollReveal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import mousasatIntro from "@/assets/videos/Mousasat_Intro.mp4.asset.json";
import mousasatOutro from "@/assets/videos/Mousasat_Outro.mp4.asset.json";
import coforgeAi from "@/assets/videos/Coforge_Ai_Model_By_Mohamed_Nasser.mp4.asset.json";
import itcIntro from "@/assets/videos/ITC_2026_Animation_Intro_By_Mohamed_Nasser.mp4.asset.json";
import povReel from "@/assets/videos/Mohamed_Nasser_Pov_Reel.mp4.asset.json";
import reel1 from "@/assets/videos/Mohamed_Nasser_Reel.mp4.asset.json";
import reel2 from "@/assets/videos/Mohamed_Nasser_Reel-2.mp4.asset.json";
import websitePreview from "@/assets/videos/Mohamed_Nasser_Website_Preview.mp4.asset.json";
import mooTeam from "@/assets/videos/Moo_Team_Site_Overview.mp4.asset.json";

type VideoItem = {
  title: string;
  category: string;
  description: string;
  src: string;
  duration: string;
  featured?: boolean;
};

const videos: VideoItem[] = [
  {
    title: "Moo Team — Site Overview",
    category: "Motion Showcase",
    description: "A full walkthrough of the Moo Team website — every section, every interaction, captured in motion.",
    src: mooTeam.url,
    duration: "0:48",
    featured: true,
  },
  {
    title: "Mohamed Nasser — Reel",
    category: "Personal Reel",
    description: "A quick-cut personal reel — who I am, what I build, and the energy behind it.",
    src: reel1.url,
    duration: "0:24",
  },
  {
    title: "Mohamed Nasser — Reel II",
    category: "Personal Reel",
    description: "Second cut of the reel — different pace, same story: a builder in motion.",
    src: reel2.url,
    duration: "0:24",
  },
  {
    title: "Website Preview",
    category: "Showcase",
    description: "A cinematic preview of this very portfolio — the story, the chapters, the craft.",
    src: websitePreview.url,
    duration: "0:19",
  },
  {
    title: "Coforge AI Model",
    category: "AI Project",
    description: "An animated showcase of the Coforge AI model I built — concept to interface.",
    src: coforgeAi.url,
    duration: "0:18",
  },
  {
    title: "ITC 2026 — Animation Intro",
    category: "Motion Design",
    description: "The animated intro I designed for ITC 2026 — bold type, sharp timing.",
    src: itcIntro.url,
    duration: "0:16",
  },
  {
    title: "POV Reel",
    category: "Personal Reel",
    description: "A point-of-view reel — a day in the life of a student who builds.",
    src: povReel.url,
    duration: "0:12",
  },
  {
    title: "MouSaSAT — Intro",
    category: "Motion Design",
    description: "The opening sting for MouSaSAT — five seconds that set the tone.",
    src: mousasatIntro.url,
    duration: "0:05",
  },
  {
    title: "MouSaSAT — Outro",
    category: "Motion Design",
    description: "The closing sting for MouSaSAT — a clean sign-off.",
    src: mousasatOutro.url,
    duration: "0:05",
  },
];

const VideoCard = ({
  video,
  index,
  onOpen,
}: {
  video: VideoItem;
  index: number;
  onOpen: () => void;
}) => {
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <ScrollReveal delay={(index % 3) * 100} direction={index % 2 === 0 ? "left" : "right"}>
      <Card
        className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/20 cursor-pointer hover:-translate-y-2 h-full"
        onClick={onOpen}
        onMouseEnter={() => ref.current?.play().catch(() => {})}
        onMouseLeave={() => {
          if (ref.current) {
            ref.current.pause();
            ref.current.currentTime = 0;
          }
        }}
      >
        <div className="relative overflow-hidden aspect-video bg-black">
          <video
            ref={ref}
            src={video.src}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" />

          <Badge className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm border border-primary/50 text-xs">
            {video.category}
          </Badge>

          <span className="absolute top-4 left-4 font-mono-tech text-[10px] tracking-widest text-foreground/80 bg-background/60 backdrop-blur-sm px-2 py-1 rounded-full border border-border/40">
            {video.duration}
          </span>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center scale-90 group-hover:scale-100 transition-transform duration-500 shadow-lg shadow-primary/40">
              <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
            </div>
          </div>
        </div>

        <div className="p-5 space-y-2">
          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
            {video.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">{video.description}</p>
        </div>
      </Card>
    </ScrollReveal>
  );
};

const Videos = () => {
  const [selected, setSelected] = useState<VideoItem | null>(null);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(true);
  const playerRef = useRef<HTMLVideoElement>(null);

  const featured = videos.find((v) => v.featured)!;
  const rest = videos.filter((v) => !v.featured);

  const togglePlay = () => {
    const el = playerRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="videos" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-32 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.2s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <span
              className="font-handwritten text-2xl md:text-4xl text-primary inline-block mb-2"
              style={{ transform: "rotate(-2deg)" }}
            >
              the screenings
            </span>
            <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-foreground leading-[0.85]">
              <span className="block">WORK IN</span>
              <span className="block text-stroke">MOTION</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
              Reels, intros, and showcases — because some stories are better told frame by frame.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured video */}
        <ScrollReveal>
          <Card
            className="overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary transition-all duration-500 group hover:shadow-2xl hover:shadow-primary/20 cursor-pointer mb-8"
            onClick={() => setSelected(featured)}
          >
            <div className="relative overflow-hidden aspect-video bg-black">
              <video
                src={featured.src}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />

              <Badge className="absolute top-5 right-5 bg-primary/90 backdrop-blur-sm border border-primary/50">
                {featured.category}
              </Badge>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-handwritten text-xl text-primary">featured</span>
                  <h3 className="font-display text-3xl md:text-5xl text-foreground leading-none">
                    {featured.title.toUpperCase()}
                  </h3>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-primary/90 text-primary-foreground text-sm font-semibold shrink-0">
                  <Play className="w-4 h-4" />
                  Watch · {featured.duration}
                </div>
              </div>
            </div>
          </Card>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((video, index) => (
            <VideoCard key={video.title} video={video} index={index} onOpen={() => setSelected(video)} />
          ))}
        </div>

        {/* Player dialog */}
        <Dialog open={!!selected} onOpenChange={() => { setSelected(null); setPlaying(true); setMuted(false); }}>
          <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-primary/20">
            {selected && (
              <div className="space-y-5">
                <DialogHeader>
                  <DialogTitle className="text-2xl md:text-3xl font-bold glow-text flex items-center gap-3">
                    <Clapperboard className="w-6 h-6 text-primary" />
                    {selected.title}
                  </DialogTitle>
                  <Badge className="w-fit mt-2 bg-primary/90">{selected.category}</Badge>
                </DialogHeader>

                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-primary/20 bg-black group/player">
                  <video
                    ref={playerRef}
                    src={selected.src}
                    autoPlay
                    loop
                    playsInline
                    muted={muted}
                    className="w-full h-full object-contain"
                    onClick={togglePlay}
                  />
                  <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2 p-3 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover/player:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={togglePlay}
                      className="w-9 h-9 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground hover:bg-primary transition-colors"
                      aria-label={playing ? "Pause" : "Play"}
                    >
                      {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <button
                      onClick={() => setMuted((m) => !m)}
                      className="w-9 h-9 rounded-full bg-card/80 border border-border/50 flex items-center justify-center text-foreground hover:border-primary transition-colors"
                      aria-label={muted ? "Unmute" : "Mute"}
                    >
                      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <span className="ml-auto font-mono-tech text-xs text-muted-foreground">{selected.duration}</span>
                    <button
                      onClick={() => playerRef.current?.requestFullscreen?.()}
                      className="w-9 h-9 rounded-full bg-card/80 border border-border/50 flex items-center justify-center text-foreground hover:border-primary transition-colors"
                      aria-label="Fullscreen"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{selected.description}</p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Videos;
