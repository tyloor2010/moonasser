import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";
import siderLaunch from "@/assets/videos/sider-launch-reel_v2.mp4.asset.json";
import mousasatLaunch from "@/assets/videos/WhatsApp_Video_2026-10-29_at_4.33.48_PM.mp4.asset.json";
import synexisPres from "@/assets/videos/synexis-presentation-v2.mp4.asset.json";
import synexisPresPoster from "@/assets/videos/posters/synexis-presentation-v2.jpg.asset.json";
import synexisEg from "@/assets/videos/synexis-egyptian-presentation-v2.mp4.asset.json";
import synexisEgPoster from "@/assets/videos/posters/synexis-egyptian-presentation-v2.jpg.asset.json";
import synexisFilm from "@/assets/videos/synexis-cinematic-film.mp4.asset.json";
import synexisFilmPoster from "@/assets/videos/posters/synexis-cinematic-film.jpg.asset.json";
import wbiVid from "@/assets/videos/website-builds-itself.mp4.asset.json";
import wbiPoster from "@/assets/videos/posters/website-builds-itself.jpg.asset.json";
import vtFilmOld from "@/assets/videos/visiontrack-itc2027-film.mp4.asset.json";
import vtFilmOldPoster from "@/assets/videos/posters/visiontrack-itc2027-film.jpg.asset.json";
import vtFilm from "@/assets/videos/visiontrack-itc2027-new-film.mp4.asset.json";
import vtFilmPoster from "@/assets/videos/posters/visiontrack-itc2027-new-film.jpg.asset.json";
import vtIsef from "@/assets/videos/visiontrack-isef2026-ecosystem-film.mp4.asset.json";
import vtIsefPoster from "@/assets/videos/posters/visiontrack-isef2026-ecosystem-film.jpg.asset.json";
import vtSwarm from "@/assets/videos/visiontrack-swarm-v3.mp4.asset.json";
import vtSwarmPoster from "@/assets/videos/posters/visiontrack-swarm-v3.jpg.asset.json";
import fieldwiseEn from "@/assets/videos/fieldwise-nasa-english.mp4.asset.json";
import fieldwiseEnPoster from "@/assets/videos/posters/fieldwise-nasa-english.jpg.asset.json";
import fieldwiseEg from "@/assets/videos/fieldwise-nasa-egyptian.mp4.asset.json";
import fieldwiseEgPoster from "@/assets/videos/posters/fieldwise-nasa-egyptian.jpg.asset.json";
import fireLaunch from "@/assets/videos/fireharmonize-instagram-launch-clean.mp4.asset.json";
import visionLaunch from "@/assets/videos/visiontrack-ai-instagram-launch.mp4.asset.json";
import personalLaunch from "@/assets/videos/mohamed-nasser-launch-reel-v3.mp4.asset.json";
import siderLaunchPoster from "@/assets/videos/posters/sider-launch-reel_v2.jpg.asset.json";
import mousasatLaunchPoster from "@/assets/videos/posters/WhatsApp_Video_2026-10-29_at_4.33.48_PM-frame.jpg.asset.json";
import fireLaunchPoster from "@/assets/videos/posters/fireharmonize-instagram-launch-clean.jpg.asset.json";
import visionLaunchPoster from "@/assets/videos/posters/visiontrack-ai-instagram-launch.jpg.asset.json";
import personalLaunchPoster from "@/assets/videos/posters/mohamed-nasser-launch-reel-v3.jpg.asset.json";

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
import whatsappVideo from "@/assets/videos/whatsapp-video-2026.mp4.asset.json";
import exteriorWalkthrough from "@/assets/videos/exterior-walkthrough.mp4.asset.json";
import mousasatStoryIii from "@/assets/videos/mousasat-story-iii.mp4.asset.json";
import visionTrackStopMotion from "@/assets/videos/Vision_Track_StopMotion.mp4.asset.json";
import visionTrackFarewell from "@/assets/videos/Vision_Track_Farewell_StopMotion.mp4.asset.json";
import visionTrackShort from "@/assets/videos/Vision_Track_Short_9x16.mp4.asset.json";
import mousaSatAnimated from "@/assets/videos/MousaSAT_animated.mp4.asset.json";
import mousaSatV2 from "@/assets/videos/MousaSAT_v2.mp4.asset.json";
import visionTrackReelV2 from "@/assets/videos/VisionTrack_AI_reel_v2.mp4.asset.json";
import desertJumpReel from "@/assets/videos/desert-jump-reel.webm.asset.json";
import desertJumpPoster from "@/assets/videos/posters/desert-jump-reel.jpg.asset.json";
import poster22 from "@/assets/videos/posters/VisionTrack_AI_reel_v2.jpg.asset.json";

import poster0 from "@/assets/videos/posters/Coforge_Ai_Model_By_Mohamed_Nasser.jpg.asset.json";
import poster1 from "@/assets/videos/posters/ITC_2026_Animation_Intro_By_Mohamed_Nasser.jpg.asset.json";
import poster2 from "@/assets/videos/posters/Mohamed_Nasser_Pov_Reel.jpg.asset.json";
import poster3 from "@/assets/videos/posters/Mohamed_Nasser_Reel-2.jpg.asset.json";
import poster4 from "@/assets/videos/posters/Mohamed_Nasser_Reel.jpg.asset.json";
import poster5 from "@/assets/videos/posters/Mohamed_Nasser_Website_Preview.jpg.asset.json";
import poster6 from "@/assets/videos/posters/Moo_Team_Site_Overview.jpg.asset.json";
import poster7 from "@/assets/videos/posters/Mousasat_Intro.jpg.asset.json";
import poster8 from "@/assets/videos/posters/Mousasat_Outro.jpg.asset.json";
import poster9 from "@/assets/videos/posters/RealSATPrep_Intro.jpg.asset.json";
import poster10 from "@/assets/videos/posters/StemerZone.jpg.asset.json";
import poster11 from "@/assets/videos/posters/Vesion_Track_Ai_ITC_2026_Version.jpg.asset.json";
import poster12 from "@/assets/videos/posters/mousasat-story-portrait.jpg.asset.json";
import poster13 from "@/assets/videos/posters/mousasat-story-v2.jpg.asset.json";
import poster14 from "@/assets/videos/posters/whatsapp-video-2026.jpg.asset.json";
import poster15 from "@/assets/videos/posters/exterior-walkthrough.jpg.asset.json";
import poster16 from "@/assets/videos/posters/mousasat-story-iii.jpg.asset.json";
import poster17 from "@/assets/videos/posters/Vision_Track_StopMotion.jpg.asset.json";
import poster19 from "@/assets/videos/posters/Vision_Track_Farewell_StopMotion.jpg.asset.json";
import poster18 from "@/assets/videos/posters/Vision_Track_Short_9x16.jpg.asset.json";
import poster20 from "@/assets/videos/posters/MousaSAT_animated.jpg.asset.json";
import poster21 from "@/assets/videos/posters/MousaSAT_v2.jpg.asset.json";

const posters: Record<string, string> = {
  Coforge_Ai_Model_By_Mohamed_Nasser: poster0.url,
  ITC_2026_Animation_Intro_By_Mohamed_Nasser: poster1.url,
  Mohamed_Nasser_Pov_Reel: poster2.url,
  "Mohamed_Nasser_Reel-2": poster3.url,
  Mohamed_Nasser_Reel: poster4.url,
  Mohamed_Nasser_Website_Preview: poster5.url,
  Moo_Team_Site_Overview: poster6.url,
  Mousasat_Intro: poster7.url,
  Mousasat_Outro: poster8.url,
  RealSATPrep_Intro: poster9.url,
  StemerZone: poster10.url,
  Vesion_Track_Ai_ITC_2026_Version: poster11.url,
  "mousasat-story-portrait": poster12.url,
  "mousasat-story-v2": poster13.url,
  "whatsapp-video-2026": poster14.url,
  "exterior-walkthrough": poster15.url,
  "mousasat-story-iii": poster16.url,
  Vision_Track_StopMotion: poster17.url,
  Vision_Track_Farewell_StopMotion: poster19.url,
  Vision_Track_Short_9x16: poster18.url,
  MousaSAT_animated: poster20.url,
  MousaSAT_v2: poster21.url,
  VisionTrack_AI_reel_v2: poster22.url,
  "desert-jump-reel": desertJumpPoster.url,
  "sider-launch-reel_v2": siderLaunchPoster.url,
  "WhatsApp_Video_2026-10-29_at_4.33.48_PM": mousasatLaunchPoster.url,
  "fireharmonize-instagram-launch-clean": fireLaunchPoster.url,
  "synexis-presentation-v2": synexisPresPoster.url,
  "synexis-egyptian-presentation-v2": synexisEgPoster.url,
  "synexis-cinematic-film": synexisFilmPoster.url,
  "visiontrack-itc2027-film": vtFilmOldPoster.url,
  "visiontrack-itc2027-new-film": vtFilmPoster.url,
  "visiontrack-isef2026-ecosystem-film": vtIsefPoster.url,
  "visiontrack-swarm-v3": vtSwarmPoster.url,
  "fieldwise-nasa-english": fieldwiseEnPoster.url,
  "fieldwise-nasa-egyptian": fieldwiseEgPoster.url,
  "visiontrack-ai-instagram-launch": visionLaunchPoster.url,
  "mohamed-nasser-launch-reel-v3": personalLaunchPoster.url,
  "website-builds-itself": wbiPoster.url,
};

type VideoItem = {
  title: string;
  category: string;
  description: string;
  src: string;
  duration: string;
  portrait?: boolean;
};

const allVideos: VideoItem[] = [
  {
    title: "VisionTrack — ITC 2027 Film",
    category: "Cinematic",
    description:
      "The VisionTrack AI film for ITC 2027 — the full story in just over three minutes.",
    src: vtFilmOld.url,
    duration: "3:10",
  },
  {
    title: "VisionTrack — ITC 2027 Film (New Cut)",
    category: "Cinematic",
    description:
      "The new cut of the VisionTrack AI film for ITC 2027 — the full story in three minutes.",
    src: vtFilm.url,
    duration: "3:00",
  },
  {
    title: "VisionTrack — ISEF 2026 Ecosystem Film",
    category: "Cinematic",
    description:
      "The VisionTrack AI ecosystem film for ISEF 2026 — the whole vision, in 4K.",
    src: vtIsef.url,
    duration: "3:30",
  },
  {
    title: "VisionTrack — Product Walkthrough",
    category: "Screen Recording",
    description:
      "A full walkthrough of VisionTrack AI — intake, evidence, matching, review and reporting, start to finish.",
    src: vtSwarm.url,
    duration: "0:37",
  },
  {
    title: "Synexis — Cinematic Film",
    category: "Cinematic",
    description:
      "The Synexis cinematic film for NASA Space Apps 2026 — the Moon, the mission, the landing site.",
    src: synexisFilm.url,
    duration: "2:20",
  },
  {
    title: "Synexis — Presentation",
    category: "Presentation",
    description:
      "The Synexis Lunar Landing Site Navigator, presented in one minute.",
    src: synexisPres.url,
    duration: "1:00",
  },
  {
    title: "Synexis — Egyptian Presentation",
    category: "Presentation",
    description: "The Synexis presentation, told in Egyptian Arabic.",
    src: synexisEg.url,
    duration: "2:01",
  },
  {
    title: "FieldWise — NASA Film (English)",
    category: "Cinematic",
    description:
      "FieldWise in thirty seconds — NASA climate data, weather and soil, in the farmer's hands. English voiceover with Arabic captions.",
    src: fieldwiseEn.url,
    duration: "0:30",
  },
  {
    title: "FieldWise — NASA Film (Egyptian)",
    category: "Cinematic",
    description: "The same FieldWise film, told in Egyptian Arabic.",
    src: fieldwiseEg.url,
    duration: "0:30",
  },
  {
    title: "Vision Track — Stop Motion",
    category: "Stop Motion",
    description:
      "The VisionTrack AI story told in stop motion — cut paper, real texture, animated one frame at a time.",
    src: visionTrackStopMotion.url,
    duration: "1:55",
  },
  {
    title: "Vision Track — Farewell",
    category: "Stop Motion",
    description:
      "The VisionTrack AI farewell — a paper-and-frame goodbye, told one frame at a time.",
    src: visionTrackFarewell.url,
    duration: "1:28",
  },
  {
    title: "Desert Jump — Reel",
    category: "Creative Reel",
    description: "A five-second desert jump cut.",
    src: desertJumpReel.url,
    duration: "0:05",
  },
  {
    title: "Exterior Walkthrough",
    category: "3D Showcase",
    description:
      "An architectural walkthrough — a full exterior tour of a modern house, rendered and animated.",
    src: exteriorWalkthrough.url,
    duration: "0:28",
  },
  {
    title: "Website Preview",
    category: "Showcase",
    description:
      "A cinematic preview of this very portfolio — the story, the chapters, the craft.",
    src: websitePreview.url,
    duration: "0:19",
  },
  {
    title: "A Website That Builds Itself",
    category: "Motion Showcase",
    description:
      "A luxury motion piece — a website assembling itself piece by piece, from blank canvas to finished page.",
    src: wbiVid.url,
    duration: "0:30",
  },
  {
    title: "Moo Team — Site Overview",
    category: "Motion Showcase",
    description:
      "A full walkthrough of the Moo Team website — every section, every interaction, captured in motion.",
    src: mooTeam.url,
    duration: "0:48",
  },
  {
    title: "StemerZone — Showcase",
    category: "Project Showcase",
    description:
      "A full look at StemerZone in motion — the interface, the flow, the feel.",
    src: stemerZone.url,
    duration: "0:20",
  },
  {
    title: "Mohamed Nasser — Reel",
    category: "Personal Reel",
    description:
      "A quick-cut personal reel — who I am, what I build, and the energy behind it.",
    src: reel1.url,
    duration: "0:24",
  },
  {
    title: "Mohamed Nasser — Reel II",
    category: "Personal Reel",
    description:
      "Second cut of the reel — different pace, same story: a builder in motion.",
    src: reel2.url,
    duration: "0:24",
  },
  {
    title: "Coforge AI Model",
    category: "AI Project",
    description:
      "An animated showcase of the Coforge AI model I built — concept to interface.",
    src: coforgeAi.url,
    duration: "0:18",
  },
  {
    title: "ITC 2026 — Animation Intro",
    category: "Motion Design",
    description:
      "The animated intro I designed for ITC 2026 — bold type, sharp timing.",
    src: itcIntro.url,
    duration: "0:16",
  },
  {
    title: "Vesion Track — AI ITC 2026",
    category: "Motion Design",
    description:
      "The extended version track for AI ITC 2026 — nearly two minutes of motion, built end to end.",
    src: vesionTrack.url,
    duration: "1:56",
  },
  {
    title: "POV Reel",
    category: "Personal Reel",
    description:
      "A point-of-view reel — a day in the life of a student who builds.",
    src: povReel.url,
    duration: "0:12",
  },
  {
    title: "RealSATPrep — Intro",
    category: "Motion Design",
    description:
      "The intro animation for RealSATPrep — ten seconds that open the experience.",
    src: realSatPrep.url,
    duration: "0:10",
  },
  {
    title: "MouSaSAT — Intro",
    category: "Motion Design",
    description:
      "The opening sting for MouSaSAT — five seconds that set the tone.",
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
  {
    title: "Quick Cut",
    category: "Personal Reel",

    description: "A three-second hit — straight to the point.",
    src: whatsappVideo.url,
    duration: "0:03",
    portrait: true,
  },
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
    title: "MouSaSAT — Story III",
    category: "Motion Design",
    description: "MouSaSAT — third story cut.",
    src: mousasatStoryIii.url,
    duration: "0:34",
    portrait: true,
  },
  {
    title: "Vision Track — Short",
    category: "Stop Motion",
    description:
      "The VisionTrack AI story in a vertical cut — made for the phone, one frame at a time.",
    src: visionTrackShort.url,
    duration: "0:56",
    portrait: true,
  },
  {
    title: "MouSaSAT — Animated Guide",
    category: "Motion Design",
    description:
      "The animated MouSaSAT guide — the SAT story, told frame by frame.",
    src: mousaSatAnimated.url,
    duration: "0:18",
    portrait: true,
  },
  {
    title: "MouSaSAT — Animated Guide II",
    category: "Motion Design",
    description:
      "The MouSaSAT story continues — another animated cut, made for the phone.",
    src: mousaSatV2.url,
    duration: "0:18",
    portrait: true,
  },
  {
    title: "VisionTrack AI — Reel II",
    category: "Motion Design",
    description:
      "The VisionTrack AI v2 reel — search, match, and find them faster, cut for the phone.",
    src: visionTrackReelV2.url,
    duration: "0:50",
    portrait: true,
  },
  {
    title: "SiderEdu — Launch Reel",
    category: "Motion Design",
    description: "The SiderEdu launch, in a vertical reel.",
    src: siderLaunch.url,
    duration: "0:16",
    portrait: true,
  },
  {
    title: "MouSaSAT — Practice Showcase",
    category: "Motion Design",
    description:
      "A vertical showcase of MouSaSAT practice questions and exams.",
    src: mousasatLaunch.url,
    duration: "0:18",
    portrait: true,
  },
  {
    title: "FireHarmonize — Launch Reel",
    category: "Motion Design",
    description: "The FireHarmonize Instagram launch reel.",
    src: fireLaunch.url,
    duration: "0:15",
    portrait: true,
  },
  {
    title: "VisionTrack AI — Launch Reel",
    category: "Motion Design",
    description: "The VisionTrack AI Instagram launch reel.",
    src: visionLaunch.url,
    duration: "0:15",
    portrait: true,
  },
  {
    title: "Mohamed Nasser — Launch Reel",
    category: "Personal Reel",
    description:
      "My projects, skills, and creative work in a thirty-second launch reel.",
    src: personalLaunch.url,
    duration: "0:30",
    portrait: true,
  },
];

const LATE_CATEGORIES = new Set(["Motion Design", "Screen Recording"]);
const videos: VideoItem[] = [
  ...allVideos.filter((v) => !LATE_CATEGORIES.has(v.category)),
  ...allVideos.filter((v) => LATE_CATEGORIES.has(v.category)),
];

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};
const posterFor = (video: VideoItem) =>
  posters[
    decodeURIComponent(video.src.split("/").pop() ?? "").replace(
      /\.(mp4|webm)$/,
      "",
    )
  ];

const Videos = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);
  const current = videos[active];

  const select = (index: number) => {
    videoRef.current?.pause();
    setActive((index + videos.length) % videos.length);
    setElapsed(0);
    setDuration(0);
    setPaused(false);
    setFailed(false);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(
          Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.25),
        );
      },
      { threshold: [0, 0.25] },
    );
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    observer.observe(stage);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    if (inView && pageVisible && !paused) {
      video
        .play()
        .then(() => {
          if (cancelled) video.pause();
        })
        .catch(() => {});
    } else video.pause();
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [active, inView, pageVisible, paused, muted]);

  useEffect(() => {
    const thumb = thumbRefs.current[active];
    const rail = thumb?.parentElement;
    if (thumb && rail)
      rail.scrollTo({
        left:
          thumb.offsetLeft -
          rail.offsetLeft -
          rail.clientWidth / 2 +
          thumb.clientWidth / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }, [active]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setPaused(false);
      video.play().catch(() => {});
    } else {
      video.pause();
      setPaused(true);
    }
  };
  const fullscreen = () => {
    const stage = stageRef.current;
    const video = videoRef.current as
      (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (stage?.requestFullscreen) stage.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
  };

  return (
    <section
      id="videos"
      className="relative py-16 md:py-24"
      onKeyDown={(event) => {
        if (event.target instanceof HTMLInputElement) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          select(active + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          select(active - 1);
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <ScrollReveal>
          <div className="flex items-end justify-between gap-4 border-b border-border pb-6 mb-6">
            <div className="min-w-0">
              <span className="font-handwritten text-primary text-xl md:text-3xl">
                the screenings
              </span>
              <h2 className="font-display text-4xl sm:text-6xl md:text-8xl leading-none tracking-normal mt-3">
                WORK IN <span className="text-stroke">MOTION.</span>
              </h2>
            </div>
            <span className="hidden md:block font-mono-tech text-xs text-muted-foreground shrink-0">
              MN / MOTION ARCHIVE
            </span>
          </div>
        </ScrollReveal>

        <div className="flex items-center justify-between mb-3 font-mono-tech text-[10px] md:text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            {current.category.toUpperCase()}
          </span>
          <span>
            <span className="text-foreground">
              {String(active + 1).padStart(2, "0")}
            </span>{" "}
            / {String(videos.length).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={stageRef}
          className="motion-cinema relative w-full overflow-hidden"
          onTouchStart={(event) => {
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            const end = event.changedTouches[0]?.clientX;
            if (
              start === null ||
              end === undefined ||
              Math.abs(end - start) < 65
            )
              return;
            select(active + (end < start ? 1 : -1));
          }}
        >
          <div key={active} className="motion-cut h-full w-full">
            <video
              ref={videoRef}
              src={current.src}
              poster={posterFor(current)}
              muted={muted}
              loop
              playsInline
              preload="none"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              disableRemotePlayback
              onContextMenu={(event) => event.preventDefault()}
              draggable={false}
              className="h-full w-full object-contain"
              aria-label={current.title}
              onTimeUpdate={(event) =>
                setElapsed(event.currentTarget.currentTime)
              }
              onLoadedMetadata={(event) =>
                setDuration(event.currentTarget.duration)
              }
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => {
                setFailed(true);
                setPlaying(false);
              }}
            />
          </div>
          {(!playing || failed) && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Button
                variant="default"
                size="icon"
                className="pointer-events-auto h-14 w-14 rounded-full"
                aria-label={failed ? "Retry video" : "Play video"}
                title={failed ? "Retry video" : "Play video"}
                onClick={() => {
                  if (failed) {
                    setFailed(false);
                    videoRef.current?.load();
                  }
                  togglePlay();
                }}
              >
                {failed ? <RotateCcw /> : <Play />}
              </Button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:gap-4 border-b border-border py-3">
          <Button
            size="icon"
            variant="ghost"
            aria-label={playing ? "Pause video" : "Play video"}
            title={playing ? "Pause" : "Play"}
            onClick={togglePlay}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <span className="font-mono-tech text-[10px] text-muted-foreground tabular-nums shrink-0">
            {formatTime(elapsed)}
          </span>
          <input
            type="range"
            id="video-progress"
            name="video-progress"
            min={0}
            max={duration || 1}
            step="0.1"
            value={elapsed}
            disabled={!duration}
            aria-label="Video progress"
            className="motion-seek min-w-0 flex-1"
            onChange={(event) => {
              const video = videoRef.current;
              if (video) {
                video.currentTime = Number(event.target.value);
                setElapsed(video.currentTime);
              }
            }}
          />
          <span className="hidden sm:block font-mono-tech text-[10px] text-muted-foreground tabular-nums">
            {duration ? formatTime(duration) : current.duration}
          </span>
          <Button
            size="icon"
            variant="ghost"
            aria-label={muted ? "Unmute video" : "Mute video"}
            title={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted(!muted)}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Fullscreen video"
            title="Fullscreen"
            onClick={fullscreen}
          >
            <Maximize />
          </Button>
        </div>

        <div className="flex items-center justify-between gap-3 py-5 md:py-7">
          <div key={active} className="motion-cut min-w-0">
            <h3 className="font-display tracking-normal text-2xl md:text-4xl leading-tight break-words">
              {current.title}
            </h3>
            <p className="font-mono-tech text-[10px] md:text-xs text-muted-foreground mt-2">
              {current.category} <span className="text-primary px-2">/</span>{" "}
              {current.duration}
            </p>
          </div>
          <div className="flex shrink-0 gap-1">
            <Button
              size="icon"
              variant="outline"
              className="rounded-full"
              aria-label="Previous video"
              title="Previous video"
              onClick={() => select(active - 1)}
            >
              <ArrowLeft />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full"
              aria-label="Next video"
              title="Next video"
              onClick={() => select(active + 1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        <div
          className="motion-filmstrip relative flex gap-3 overflow-x-auto pb-4"
          aria-label="Video archive"
        >
          {videos.map((video, index) => (
            <Button
              ref={(element) => {
                thumbRefs.current[index] = element;
              }}
              key={video.src}
              variant="ghost"
              aria-label={`Watch ${video.title}`}
              aria-pressed={index === active}
              onClick={() => select(index)}
              className={`group h-auto w-36 md:w-44 shrink-0 flex-col items-stretch gap-0 rounded-none p-0 whitespace-normal text-left hover:bg-transparent ${index === active ? "text-foreground" : "text-muted-foreground"}`}
            >
              <div
                className={`relative aspect-video w-full overflow-hidden border-2 transition-colors ${index === active ? "border-primary" : "border-transparent"}`}
              >
                <img
                  src={posterFor(video)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105"
                />
                <span className="motion-thumb-number absolute top-1 left-1 font-mono-tech text-[10px] px-1.5 py-0.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index === active && (
                  <span
                    className="absolute bottom-2 right-2 flex items-end gap-0.5 h-3"
                    aria-hidden="true"
                  >
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`w-1 h-full bg-primary ${playing ? "animate-eq motion-reduce:animate-none" : ""}`}
                        style={{ animationDelay: `${i * 0.18}s` }}
                      />
                    ))}
                  </span>
                )}
              </div>
              <span className="text-xs leading-snug pt-2 line-clamp-2 min-h-10">
                {video.title}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;
