import siderEduLogo from "@/assets/projects/sideredu-logo.webp";
import mousasatLogo from "@/assets/projects/mousasat-logo.webp";
import realsatprepLogoAsset from "@/assets/projects/realsatprep-logo-yellow.webp.asset.json";
import siderIgcseLogo from "@/assets/projects/siderigcse-logo.webp";
import stemEduLogoAsset from "@/assets/projects/stem-edu-logo.webp.asset.json";
import synexisAsset from "@/assets/projects/synexis-logo-black.webp.asset.json";
import stemEgyptHubAsset from "@/assets/projects/stem-egypt-hub.webp.asset.json";
import visiontrackAsset from "@/assets/projects/visiontrack-ai-logo.jpg.asset.json";
import visiontrackV2Asset from "@/assets/projects/visiontrack-ai-v2-logo.png.asset.json";
import fieldwiseAsset from "@/assets/projects/fieldwise-logo.webp.asset.json";

export type Project = { title: string; category: string; description: string; detailedDescription: string; image: string; imageBg: string; imageFit?: "cover" | "contain"; tools: string[]; link?: string };

export const PROJECTS: Project[] = [
    {
      title: "VisionTrack AI",
      category: "AI / Computer Vision",
      description: "Finding missing persons faster, smarter, safer â€” built for ITC-Egypt 2026.",
      detailedDescription: "VisionTrack AI is my project for the International Telecommunication Conference (ITC-Egypt 2026), hosted by the Air Defence College. It uses AI and computer vision to help find missing persons faster, smarter, and safer â€” turning camera feeds and data into real leads when every minute matters.",
      image: "/media/4950d2ca-b633-47b5-aa24-f860a7c5cb5f/visiontrack-ai-logo.jpg",
      imageBg: "bg-black",
      tools: ["AI", "Computer Vision", "Python", "ITC 2026"],
    },
    {
      title: "VisionTrack AI v2",
      category: "AI / Computer Vision",
      description: "Search & Match â€” the next step for VisionTrack.",
      detailedDescription: "VisionTrack AI v2 is the second generation of my missing-persons search system, upgraded with a Search & Match engine that matches faces and identities across camera feeds in real time â€” faster results when every second counts.",
      image: "/media/ecebdbcb-9d7b-49eb-a04f-2a69dd223a57/visiontrack-ai-v2-logo.png",
      imageBg: "bg-black",
      tools: ["AI", "Computer Vision", "Search & Match", "ITC 2026"],
      link: "https://visiontrackai.site/",
    },

    {
      title: "SiderEdu",
      category: "EdTech Platform",
      description: "An online learning platform â€” your next step in learning.",
      detailedDescription: "SiderEdu is an education platform that helps students take their next step in learning. I designed and built the full experience â€” clean pages, clear navigation, and a look that makes studying feel simple.",
      image: siderEduLogo,
      imageBg: "bg-white",
      link: "https://sideredu.com",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "MouSaSAT",
      category: "EdTech Platform",
      description: "A dedicated SAT preparation website for students aiming high.",
      detailedDescription: "MouSaSAT is a focused SAT prep site â€” organized content, practice resources, and a straightforward interface so students can find what they need fast and get to studying.",
      image: mousasatLogo,
      imageBg: "bg-black",
      link: "https://mousasat.com",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Real SAT Prep",
      category: "EdTech Platform",
      description: "Real practice, real prep â€” a hub for serious SAT preparation.",
      detailedDescription: "Real SAT Prep brings practice and preparation together in one place. Built from scratch with a bold, energetic identity that matches how it feels to actually improve your score.",
      image: realsatprepLogoAsset.url,
      imageBg: "bg-white",
      link: "https://realsatprep.com",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Sider IGCSE",
      category: "EdTech Platform",
      description: "An IGCSE learning companion â€” your next step in learning.",
      detailedDescription: "Sider IGCSE is a friendly learning companion for IGCSE students, with a playful mascot-led design that makes revision feel less like a chore and more like a game.",
      image: siderIgcseLogo,
      imageBg: "bg-white",
      link: "https://siderigcse.lovable.app/",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "STEM Egypt Hub",
      category: "EdTech Platform",
      description: "A STEM learning hub for Egyptian secondary students â€” lessons, question banks, and e-exams.",
      detailedDescription: "STEM Egypt Hub is an online learning platform for secondary students in Egypt â€” curriculum-aligned content, video lessons, live classes, a question bank, e-exams, and progress reports for parents.",
      image: stemEgyptHubAsset.url,
      imageBg: "bg-white",
      link: "https://stem-egypt-hub.lovable.app/",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Step Education",
      category: "EdTech Platform",
      description: "Step by step to your future â€” an education platform for guided learning.",
      detailedDescription: "Step Education is an education platform built around one idea: move forward step by step. I designed and built the experience so learners can follow a clear, simple path â€” step by step to their future.",
      image: stemEduLogoAsset.url,
      imageBg: "bg-white",
      tools: ["React", "TypeScript", "Web Platform"],
    },
    {
      title: "Synexis",
      category: "Space / Data",
      description: "NASA Space Apps Challenge 2026 â€” Lunar Landing Site Navigator.",
      detailedDescription: "Synexis is my NASA Space Apps Challenge 2026 project: a Lunar Landing Site Navigator. Pick a different site and a different date, and see a different window to the Sun and Earth â€” built on JPL Horizons data, lunar coordinates and source-traceable results.",
      image: synexisAsset.url,
      imageBg: "bg-black",
      imageFit: "contain",
      link: "https://synexiss.site/",
      tools: ["NASA Space Apps", "JPL Horizons", "Lunar Data"],
    },
    {
      title: "FieldWise",
      category: "Space / AgriTech",
      description: "Scientific data, in the farmer's hands.",
      detailedDescription: "FieldWise is my NASA project for farmers. It combines NASA climate data, weather, soil and crop needs with each farmer's own priorities â€” so they can choose the right crop for the right field, and not lose a season to bad timing.",
      image: fieldwiseAsset.url,
      imageBg: "bg-white",
      link: "https://fieldwise-project.vercel.app/",
      tools: ["NASA Data", "Climate & Soil", "AgriTech"],
    },
  ];

