import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, MousePointer2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "./ScrollReveal";

import mousasatIntro from "@/assets/videos/Mousasat_Intro.mp4.asset.json";
import mousasatOutro from "@/assets/videos/Mousasat_Outro.mp4.asset.json";
import coforgeAi from "@/assets/videos/Coforge_Ai_Model_By_Mohamed_Nasser.mp4.asset.json";
import itcIntro from "@/assets/videos/ITC_2026_Animation_Intro_By_Mohamed_Nasser.mp4.asset.json";
import povReel from "@/assets/videos/Mohamed_Nasser_Pov_Reel.mp4.asset.json";
import reel1 from "@/assets/videos/Mohamed_Nasser_Reel.mp4.asset.json";
import reel2 from "@/assets/videos/Mohamed_Nasser_Reel-2.mp4.asset.json";
import websitePreview from "@/assets/videos/Mohamed_Nasser_Website_Preview.mp4.asset.json";
import mooTeam from "@/assets/videos/Moo_Team_Site_Overview.mp4.asset.json";
import vesionTrack from "@/assets/videos/Vesion_Track_Ai_ITC_2026_Version.mp4.asset.json";
import realSatPrep from "@/assets/videos/RealSATPrep_Intro.mp4.asset.json";
import stemerZone from "@/assets/videos/StemerZone.mp4.asset.json";
import mousasatStory from "@/assets/videos/mousasat-story-portrait.mp4.asset.json";
import mousasatStoryV2 from "@/assets/videos/mousasat-story-v2.mp4.asset.json";

type VideoItem = {
  title: string;
  category: string;
  description: string;
  src: string;
  duration: string;
  portrait?: boolean;
};

const videos: VideoItem[] = [
  {
    title: "MouSaSAT — Story",
    category: "Motion Design",
    description: "MouSaSAT — portrait story.",
    src: mousasatStory.url,
    duration: "0:19",
    portrait: true,
  },
  {
    title: "MouSaSAT — Story II",
    category: "Motion Design",
    description: "MouSaSAT — second story cut.",
    src: mousasatStoryV2.url,
    duration: "0:19",
    portrait: true,
  },
  {
    title: "Moo Team — Site Overview",
    category: "Motion Showcase",
    description: "A full walkthrough of the Moo Team website — every section, every interaction, captured in motion.",
    src: mooTeam.url,
    duration: "0:48",
  },
  {
    title: "StemerZone — Showcase",
    category: "Project Showcase",
    description: "A full look at StemerZone in motion — the interface, the flow, the feel.",
    src: stemerZone.url,
    duration: "0:20",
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
    title: "Vesion Track — AI ITC 2026",
    category: "Motion Design",
    description: "The extended version track for AI ITC 2026 — nearly two minutes of motion, built end to end.",
    src: vesionTrack.url,
    duration: "1:56",
  },
  {
    title: "POV Reel",
    category: "Personal Reel",
    description: "A point-of-view reel — a day in the life of a student who builds.",
    src: povReel.url,
    duration: "0:12",
  },
  {
    title: "RealSATPrep — Intro",
    category: "Motion Design",
    description: "The intro animation for RealSATPrep — ten seconds that open the experience.",
    src: realSatPrep.url,
    duration: "0:10",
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

const Videos = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.25));
    }, { threshold: [0, 0.25] });
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    observer.observe(stage);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Scroll-driven switching: the tall track pins the stage; scroll position picks the video
  useEffect(() => {
    let raf = 0;
    let lastActive = -1;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable <= 0) return;
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));
        // Progress bar updated directly — no re-render per frame
        if (barRef.current) barRef.current.style.width = `${p * 100}%`;
        const next = Math.min(videos.length - 1, Math.floor(p * videos.length));
        if (next !== lastActive) {
          lastActive = next;
          setActive(next);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Play only the visible, active video; silence it when leaving the gallery.
  useEffect(() => {
    let cancelled = false;
    const mountedVideos = [...videoRefs.current];
    mountedVideos.forEach((el, i) => {
      if (!el) return;
      if (i === active && inView && pageVisible) {
        el.play().then(() => {
          if (cancelled) el.pause();
        }).catch(() => {});
      } else {
        el.pause();
      }
    });
    return () => {
      cancelled = true;
      mountedVideos.forEach((el) => el?.pause());
    };
  }, [active, inView, pageVisible, muted]);

  const current = videos[active];

  return (
    <section id="videos" className="relative">
      {/* Section heading */}
      <div className="container mx-auto px-4 pt-20 pb-10">
        <ScrollReveal>
          <div>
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
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl flex items-center gap-2">
              <MousePointer2 className="w-4 h-4 text-primary shrink-0" />
              Keep scrolling — the reel flips itself.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Tall scroll track — one viewport per video */}
      <div ref={trackRef} style={{ height: `${videos.length * 100}vh` }} className="relative">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 right-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.2s" }} />
          </div>

          {/* The stage — one video at a time */}
          <div ref={stageRef} className="relative w-[92vw] max-w-5xl h-[60vh] md:h-auto md:aspect-video rounded-2xl overflow-hidden border border-border/50 bg-black shadow-2xl shadow-primary/10">
            {videos.map((v, i) => (
              // Only mount the active video and its immediate neighbors —
              // keeps the compositor light and the scroll smooth
              Math.abs(i - active) > 1 ? null : (
              <div
                key={v.title}
                className="absolute inset-0 transition-all duration-700 ease-out will-change-transform"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: i === active
                    ? "scale(1) translateY(0)"
                    : i < active
                      ? "scale(1.08) translateY(-24px)"
                      : "scale(0.94) translateY(24px)",
                  pointerEvents: i === active ? "auto" : "none",
                }}
              >
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={v.src}
                  muted={muted}
                  loop
                  playsInline
                  preload="none"
                  className={v.portrait ? "w-full h-full object-contain" : "w-full h-full object-contain md:object-cover"}
                />
              </div>
              )
            ))}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent pointer-events-none" />

            {/* Title overlay — swaps with animation */}
            <div key={active} className="absolute bottom-0 left-0 right-0 p-5 md:p-8 animate-title-swap pointer-events-none">
              <Badge className="bg-primary/90 border border-primary/50 mb-3">{current.category}</Badge>
              <h3 className="font-display text-xl md:text-5xl text-foreground leading-tight break-words pr-14 md:pr-0">
                {current.title.toUpperCase()}
              </h3>
              <p className="hidden md:block mt-2 text-muted-foreground max-w-xl text-sm">
                {current.description}
              </p>
            </div>

            {/* Counter */}
            <div className="absolute top-4 left-4 font-mono-tech text-xs tracking-widest text-foreground/80 bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/40">
              {String(active + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}
            </div>

            {/* Duration */}
            <div className="absolute top-4 right-16 font-mono-tech text-xs tracking-widest text-foreground/80 bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/40">
              {current.duration}
            </div>

            {/* Mute toggle */}
            <button
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/60 backdrop-blur-sm border border-border/40 flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Progress rail */}
          <div className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-2">
            {videos.map((v, i) => (
              <div
                key={v.title}
                className={`rounded-full transition-all duration-500 ${
                  i === active
                    ? "w-1.5 h-8 bg-primary shadow-lg shadow-primary/50"
                    : "w-1.5 h-1.5 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          {/* Bottom progress bar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-border/40 rounded-full overflow-hidden">
            <div
              ref={barRef}
              className="h-full bg-primary rounded-full"
              style={{ width: "0%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Videos;
