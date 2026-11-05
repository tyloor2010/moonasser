import { Facebook, Github, Globe, Music2, Instagram, Linkedin, Rocket, type LucideIcon } from "lucide-react";

export const EMAIL = "moonasser.official@gmail.com";

export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
};

export const SOCIALS: Social[] = [
  {
    label: "LinkedIn",
    handle: "in/mohamed-nasser",
    href: "https://www.linkedin.com/in/mohamed-nasser-377b6b404",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    handle: "nohamednasser",
    href: "https://github.com/nohamednasser",
    icon: Github,
  },
  {
    label: "Portfolio",
    handle: "moonasser.site",
    href: "https://moonasser.site",
    icon: Globe,
  },
  {
    label: "Instagram",
    handle: "m_m7md33",
    href: "https://www.instagram.com/m_m7md33",
    icon: Instagram,
  },
  {
    label: "TikTok",
    handle: "@m_m7md33",
    href: "https://www.tiktok.com/@m_m7md33",
    icon: Music2,
  },
  {
    label: "Facebook",
    handle: "Mohamed Nasser",
    href: "https://www.facebook.com/profile.php?id=61591259158690",
    icon: Facebook,
  },
  {
    label: "SaaS Marketplace",
    handle: "@randomboyz",
    href: "https://framer.com/@randomboyz/",
    icon: Rocket,
  },
];
