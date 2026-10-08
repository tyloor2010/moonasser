import { Github, Globe, Instagram, Linkedin, Rocket, type LucideIcon } from "lucide-react";

export const EMAIL = "mohamednasser75689@gmail.com";

export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
};

export const SOCIALS: Social[] = [
  {
    label: "LinkedIn",
    handle: "mohamed-nasser-377b6b404",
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
    label: "SaaS Marketplace",
    handle: "framer.com/@randomboyz",
    href: "https://framer.com/@randomboyz/",
    icon: Rocket,
  },
];
