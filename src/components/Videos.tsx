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



const posters: Record<string, string> = {
  Coforge_Ai_Model_By_Mohamed_Nasser: "/media/bb5d30bf-4306-4435-abff-89aec243c112/Coforge_Ai_Model_By_Mohamed_Nasser.jpg",
  ITC_2026_Animation_Intro_By_Mohamed_Nasser: "/media/8f5bb9bc-8de5-4d9c-a7c4-114a778a620d/ITC_2026_Animation_Intro_By_Mohamed_Nasser.jpg",
  Mohamed_Nasser_Pov_Reel: "/media/9d9ba8eb-e916-4048-80f3-5d6d986da8e1/Mohamed_Nasser_Pov_Reel.jpg",
  "Mohamed_Nasser_Reel-2": "/media/fbe70b21-f10b-4f02-9335-e733f185bbc0/Mohamed_Nasser_Reel-2.jpg",
  Mohamed_Nasser_Reel: "/media/fa8ad036-dba6-4576-8bba-958f34f2a0b2/Mohamed_Nasser_Reel.jpg",
  Mohamed_Nasser_Website_Preview: "/media/38e53bc2-0c38-40e1-91c8-1dad343c8911/Mohamed_Nasser_Website_Preview.jpg",
  Moo_Team_Site_Overview: "/media/fcf2a792-1f76-475f-885d-b4a8de84c225/Moo_Team_Site_Overview.jpg",
  Mousasat_Intro: "/media/0ddabcc6-5c6e-446b-ac72-5d70fd171059/Mousasat_Intro.jpg",
  Mousasat_Outro: "/media/83177d55-2207-4be3-afe2-94395dd0f030/Mousasat_Outro.jpg",
  RealSATPrep_Intro: "/media/a26e8c60-ad0f-40a2-a7cd-ca3952894625/RealSATPrep_Intro.jpg",
  StemerZone: "/media/808b2a62-5484-40d8-ae4c-0fe19fd34e55/StemerZone.jpg",
  Vesion_Track_Ai_ITC_2026_Version: "/media/9237c1a1-aa30-40db-aa61-2a1aff26b406/Vesion_Track_Ai_ITC_2026_Version.jpg",
  "mousasat-story-portrait": "/media/ad194cfe-b20f-4af6-a6c5-a7a70fb34010/mousasat-story-portrait.jpg",
  "mousasat-story-v2": "/media/101d4f19-5775-4a4b-baa8-910bbaf22423/mousasat-story-v2.jpg",
  "whatsapp-video-2026": "/media/e8b71837-e94b-4edf-be94-1a82322f3500/whatsapp-video-2026.jpg",
  "exterior-walkthrough": "/media/65a52420-e2c4-4190-911c-01c773f4882c/exterior-walkthrough.jpg",
  "mousasat-story-iii": "/media/5458ec9c-3e5d-4c29-9478-1d4ae02619f7/mousasat-story-iii.jpg",
  Vision_Track_StopMotion: "/media/568fe2f4-8a3d-4d41-827f-63247b558268/Vision_Track_StopMotion.jpg",
  Vision_Track_Farewell_StopMotion: "/media/6e63e92a-6546-4d3d-9fd5-6cf9502a3949/Vision_Track_Farewell_StopMotion.jpg",
  Vision_Track_Short_9x16: "/media/9c864b9c-9120-48dd-9e2d-2e09123962d4/Vision_Track_Short_9x16.jpg",
  MousaSAT_animated: "/media/8a567004-6b75-4618-bb20-5ed6decaabd4/MousaSAT_animated.jpg",
  MousaSAT_v2: "/media/a68668b8-1ae7-41c0-af38-641488f65559/MousaSAT_v2.jpg",
  VisionTrack_AI_reel_v2: "/media/6fe4d577-d977-44cb-b8c3-b553af89e809/VisionTrack_AI_reel_v2.jpg",
  "desert-jump-reel": "/media/b1ae6bdf-39d9-495b-a234-2370123de323/desert-jump-reel.jpg",
  "sider-launch-reel_v2": "/media/885476d1-0e3c-4f65-9435-d577fae4bd12/sider-launch-reel_v2.jpg",
  "WhatsApp_Video_2026-10-29_at_4.33.48_PM": "/media/6c503c61-3c35-40af-ac03-178cf4aef212/WhatsApp_Video_2026-10-29_at_4.33.48_PM-frame.jpg",
  "fireharmonize-instagram-launch-clean": "/media/2dadc45b-358e-4d54-ba08-f4ccedc8d175/fireharmonize-instagram-launch-clean.jpg",
  "synexis-presentation-v2": "/media/377649ef-3991-4d4c-9b80-fad8017e474e/synexis-presentation-v2.jpg",
  "synexis-egyptian-presentation-v2": "/media/d0fb4c88-7abb-4b31-8bef-e84628291777/synexis-egyptian-presentation-v2.jpg",
  "synexis-cinematic-film": "/media/e5a877c4-bee2-4692-be95-f7a5aca7ca9f/synexis-cinematic-film.jpg",
  "visiontrack-itc2027-film": "/media/66c79762-1220-4caf-897d-3f61f13b4fe4/visiontrack-itc2027-film.jpg",
  "visiontrack-itc2027-new-film": "/media/9a8700cb-2b3d-4063-a53e-1b4a24d96133/visiontrack-itc2027-new-film.jpg",
  "visiontrack-isef2026-ecosystem-film": "/media/a6abf09e-1de3-4f41-9129-7b87522f8897/visiontrack-isef2026-ecosystem-film.jpg",
  "visiontrack-swarm-v3": "/media/837d6a66-5cdc-4e06-b85b-08bca8d565d8/visiontrack-swarm-v3.jpg",
  "fieldwise-nasa-english": "/media/8463dc4b-e777-42d3-9ab0-0058814721c3/fieldwise-nasa-english.jpg",
  "fieldwise-nasa-egyptian": "/media/04a091e7-96e4-4174-8b50-dee467eccbb1/fieldwise-nasa-egyptian.jpg",
  "visiontrack-ai-instagram-launch": "/media/76bfa41e-6e2c-402c-92f5-c0552453fb73/visiontrack-ai-instagram-launch.jpg",
  "mohamed-nasser-launch-reel-v3": "/media/ca0993c0-c9fa-43a2-b0b0-55dc59a2220b/mohamed-nasser-launch-reel-v3.jpg",
  "website-builds-itself": "/media/d3de2753-d44c-49d0-bf37-411fb437edeb/website-builds-itself.jpg",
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
    src: "/media/a7718a92-5d14-472e-87d8-f614d09c8a35/visiontrack-itc2027-film.mp4",
    duration: "3:10",
  },
  {
    title: "VisionTrack — ITC 2027 Film (New Cut)",
    category: "Cinematic",
    description:
      "The new cut of the VisionTrack AI film for ITC 2027 — the full story in three minutes.",
    src: "/media/f8657fd0-dbad-4874-b376-a25bc81d5679/visiontrack-itc2027-new-film.mp4",
    duration: "3:00",
  },
  {
    title: "VisionTrack — ISEF 2026 Ecosystem Film",
    category: "Cinematic",
    description:
      "The VisionTrack AI ecosystem film for ISEF 2026 — the whole vision, in 4K.",
    src: "/media/0d88d57d-adb5-4056-915f-d5cc86a82c2b/visiontrack-isef2026-ecosystem-film.mp4",
    duration: "3:30",
  },
  {
    title: "VisionTrack — Product Walkthrough",
    category: "Screen Recording",
    description:
      "A full walkthrough of VisionTrack AI — intake, evidence, matching, review and reporting, start to finish.",
    src: "/media/03e292cb-19ab-4eef-81ab-37084cd5bd20/visiontrack-swarm-v3.mp4",
    duration: "0:37",
  },
  {
    title: "Synexis — Cinematic Film",
    category: "Cinematic",
    description:
      "The Synexis cinematic film for NASA Space Apps 2026 — the Moon, the mission, the landing site.",
    src: "/media/c89b033f-3ef7-4b28-8b8f-8fd4992684c2/synexis-cinematic-film.mp4",
    duration: "2:20",
  },
  {
    title: "Synexis — Presentation",
    category: "Presentation",
    description:
      "The Synexis Lunar Landing Site Navigator, presented in one minute.",
    src: "/media/4f26fd0d-93ef-4f4c-a38a-0114af557b0e/synexis-presentation-v2.mp4",
    duration: "1:00",
  },
  {
    title: "Synexis — Egyptian Presentation",
    category: "Presentation",
    description: "The Synexis presentation, told in Egyptian Arabic.",
    src: "/media/47fa4426-25cc-45e9-8193-8d0551d8a9b6/synexis-egyptian-presentation-v2.mp4",
    duration: "2:01",
  },
  {
    title: "FieldWise — NASA Film (English)",
    category: "Cinematic",
    description:
      "FieldWise in thirty seconds — NASA climate data, weather and soil, in the farmer's hands. English voiceover with Arabic captions.",
    src: "/media/7daf5867-c556-49c7-b17d-8f6780a8065e/fieldwise-nasa-english.mp4",
    duration: "0:30",
  },
  {
    title: "FieldWise — NASA Film (Egyptian)",
    category: "Cinematic",
    description: "The same FieldWise film, told in Egyptian Arabic.",
    src: "/media/ce3de1b7-d9c0-47d1-8a2b-7518667f3d1c/fieldwise-nasa-egyptian.mp4",
    duration: "0:30",
  },
  {
    title: "Vision Track — Stop Motion",
    category: "Stop Motion",
    description:
      "The VisionTrack AI story told in stop motion — cut paper, real texture, animated one frame at a time.",
    src: "/media/2a420531-385f-4422-b41b-0e7a5fa344fd/Vision_Track_StopMotion.mp4",
    duration: "1:55",
  },
  {
    title: "Vision Track — Farewell",
    category: "Stop Motion",
    description:
      "The VisionTrack AI farewell — a paper-and-frame goodbye, told one frame at a time.",
    src: "/media/76e417b8-29ee-4d93-ab16-77d7cc260bb3/Vision_Track_Farewell_StopMotion.mp4",
    duration: "1:28",
  },
  {
    title: "Desert Jump — Reel",
    category: "Creative Reel",
    description: "A five-second desert jump cut.",
    src: "/media/c84c76d2-cef4-46a8-826c-f3bd12e22060/desert-jump-reel.webm",
    duration: "0:05",
  },
  {
    title: "Exterior Walkthrough",
    category: "3D Showcase",
    description:
      "An architectural walkthrough — a full exterior tour of a modern house, rendered and animated.",
    src: "/media/607f5366-fa8c-4cdd-8466-f557150e3751/exterior-walkthrough.mp4",
    duration: "0:28",
  },
  {
    title: "Website Preview",
    category: "Showcase",
    description:
      "A cinematic preview of this very portfolio — the story, the chapters, the craft.",
    src: "/media/406dba4c-e48f-42bd-ae82-c8a363eb6c52/Mohamed_Nasser_Website_Preview.mp4",
    duration: "0:19",
  },
  {
    title: "A Website That Builds Itself",
    category: "Motion Showcase",
    description:
      "A luxury motion piece — a website assembling itself piece by piece, from blank canvas to finished page.",
    src: "/media/e3c1cab0-a709-481f-b950-108d4487e4ef/website-builds-itself.mp4",
    duration: "0:30",
  },
  {
    title: "Moo Team — Site Overview",
    category: "Motion Showcase",
    description:
      "A full walkthrough of the Moo Team website — every section, every interaction, captured in motion.",
    src: "/media/d5a5d5b0-579d-462b-b85b-5fbc896a57f3/Moo_Team_Site_Overview.mp4",
    duration: "0:48",
  },
  {
    title: "StemerZone — Showcase",
    category: "Project Showcase",
    description:
      "A full look at StemerZone in motion — the interface, the flow, the feel.",
    src: "/media/880471b5-60f3-40bd-be69-4fc0a023598e/StemerZone.mp4",
    duration: "0:20",
  },
  {
    title: "Mohamed Nasser — Reel",
    category: "Personal Reel",
    description:
      "A quick-cut personal reel — who I am, what I build, and the energy behind it.",
    src: "/media/adfbe7f0-4d17-4f67-9559-2f5e86e293f0/Mohamed_Nasser_Reel.mp4",
    duration: "0:24",
  },
  {
    title: "Mohamed Nasser — Reel II",
    category: "Personal Reel",
    description:
      "Second cut of the reel — different pace, same story: a builder in motion.",
    src: "/media/9291c40b-ac98-4e4c-b820-e74916f37ca8/Mohamed_Nasser_Reel-2.mp4",
    duration: "0:24",
  },
  {
    title: "Coforge AI Model",
    category: "AI Project",
    description:
      "An animated showcase of the Coforge AI model I built — concept to interface.",
    src: "/media/bdbfe100-4599-4e05-afba-07e21fe41cb6/Coforge_Ai_Model_By_Mohamed_Nasser.mp4",
    duration: "0:18",
  },
  {
    title: "ITC 2026 — Animation Intro",
    category: "Motion Design",
    description:
      "The animated intro I designed for ITC 2026 — bold type, sharp timing.",
    src: "/media/a35d73a4-1100-4672-b1a5-857e9a241e52/ITC_2026_Animation_Intro_By_Mohamed_Nasser.mp4",
    duration: "0:16",
  },
  {
    title: "Vesion Track — AI ITC 2026",
    category: "Motion Design",
    description:
      "The extended version track for AI ITC 2026 — nearly two minutes of motion, built end to end.",
    src: "/media/ac38c350-7654-4015-885c-1bc3420a5b23/Vesion_Track_Ai_ITC_2026_Version.mp4",
    duration: "1:56",
  },
  {
    title: "POV Reel",
    category: "Personal Reel",
    description:
      "A point-of-view reel — a day in the life of a student who builds.",
    src: "/media/a2e5a96c-14bd-4e89-8eea-210610919bd2/Mohamed_Nasser_Pov_Reel.mp4",
    duration: "0:12",
  },
  {
    title: "RealSATPrep — Intro",
    category: "Motion Design",
    description:
      "The intro animation for RealSATPrep — ten seconds that open the experience.",
    src: "/media/8abb7880-24b4-49d7-bb44-73cdb3aa48c8/RealSATPrep_Intro.mp4",
    duration: "0:10",
  },
  {
    title: "MouSaSAT — Intro",
    category: "Motion Design",
    description:
      "The opening sting for MouSaSAT — five seconds that set the tone.",
    src: "/media/8c087721-c6a9-4bfc-b50c-9df81113e1e9/Mousasat_Intro.mp4",
    duration: "0:05",
  },
  {
    title: "MouSaSAT — Outro",
    category: "Motion Design",
    description: "The closing sting for MouSaSAT — a clean sign-off.",
    src: "/media/205b486e-9256-4b50-af72-70443a05e79e/Mousasat_Outro.mp4",
    duration: "0:05",
  },
  {
    title: "Quick Cut",
    category: "Personal Reel",

    description: "A three-second hit — straight to the point.",
    src: "/media/53213b62-a66c-4a9d-b85a-f2b00a658e5e/whatsapp-video-2026.mp4",
    duration: "0:03",
    portrait: true,
  },
  {
    title: "MouSaSAT — Story",
    category: "Motion Design",
    description: "MouSaSAT — portrait story.",
    src: "/media/a2aadc55-9318-432b-ad82-810cdb9446ea/mousasat-story-portrait.mp4",
    duration: "0:19",
    portrait: true,
  },
  {
    title: "MouSaSAT — Story II",
    category: "Motion Design",
    description: "MouSaSAT — second story cut.",
    src: "/media/b5c5f87a-eaa7-456f-9923-288dd68c671c/mousasat-story-v2.mp4",
    duration: "0:19",
    portrait: true,
  },
  {
    title: "MouSaSAT — Story III",
    category: "Motion Design",
    description: "MouSaSAT — third story cut.",
    src: "/media/b671779b-6d17-45e7-9329-6dec71d27d43/mousasat-story-iii.mp4",
    duration: "0:34",
    portrait: true,
  },
  {
    title: "Vision Track — Short",
    category: "Stop Motion",
    description:
      "The VisionTrack AI story in a vertical cut — made for the phone, one frame at a time.",
    src: "/media/340c7cbf-ddf3-456a-a7ca-d5424d761d89/Vision_Track_Short_9x16.mp4",
    duration: "0:56",
    portrait: true,
  },
  {
    title: "MouSaSAT — Animated Guide",
    category: "Motion Design",
    description:
      "The animated MouSaSAT guide — the SAT story, told frame by frame.",
    src: "/media/73da62d9-03bd-446f-9888-70275c6fa726/MousaSAT_animated.mp4",
    duration: "0:18",
    portrait: true,
  },
  {
    title: "MouSaSAT — Animated Guide II",
    category: "Motion Design",
    description:
      "The MouSaSAT story continues — another animated cut, made for the phone.",
    src: "/media/ce25929b-60d0-4250-9922-2704316d66ff/MousaSAT_v2.mp4",
    duration: "0:18",
    portrait: true,
  },
  {
    title: "VisionTrack AI — Reel II",
    category: "Motion Design",
    description:
      "The VisionTrack AI v2 reel — search, match, and find them faster, cut for the phone.",
    src: "/media/8c8e4040-8acc-4918-9cdb-2d3ccced012a/VisionTrack_AI_reel_v2.mp4",
    duration: "0:50",
    portrait: true,
  },
  {
    title: "SiderEdu — Launch Reel",
    category: "Motion Design",
    description: "The SiderEdu launch, in a vertical reel.",
    src: "/media/708dacd5-c9bb-4230-bef5-b7ea2d0a68d3/sider-launch-reel_v2.mp4",
    duration: "0:16",
    portrait: true,
  },
  {
    title: "MouSaSAT — Practice Showcase",
    category: "Motion Design",
    description:
      "A vertical showcase of MouSaSAT practice questions and exams.",
    src: "/media/389a520e-2cc4-4470-ad30-d53849821161/WhatsApp_Video_2026-10-29_at_4.33.48_PM.mp4",
    duration: "0:18",
    portrait: true,
  },
  {
    title: "FireHarmonize — Launch Reel",
    category: "Motion Design",
    description: "The FireHarmonize Instagram launch reel.",
    src: "/media/54b0da5b-a14d-4d2b-ba65-99f7b9cdec52/fireharmonize-instagram-launch-clean.mp4",
    duration: "0:15",
    portrait: true,
  },
  {
    title: "VisionTrack AI — Launch Reel",
    category: "Motion Design",
    description: "The VisionTrack AI Instagram launch reel.",
    src: "/media/6bd7bbb8-9816-426f-9ffc-7c3b112643e8/visiontrack-ai-instagram-launch.mp4",
    duration: "0:15",
    portrait: true,
  },
  {
    title: "Mohamed Nasser — Launch Reel",
    category: "Personal Reel",
    description:
      "My projects, skills, and creative work in a thirty-second launch reel.",
    src: "/media/1a1202e9-f37f-45d4-b538-72b4f529c9dc/mohamed-nasser-launch-reel-v3.mp4",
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
