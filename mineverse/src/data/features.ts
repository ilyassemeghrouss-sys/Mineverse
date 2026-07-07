import {
  Sparkles,
  Image as ImageIcon,
  Swords,
  Map,
  Dices,
  Blocks,
  type LucideIcon,
} from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: Sparkles,
    title: "Premium Mods",
    description:
      "Hand-picked mods that add new dimensions, tools, and mechanics to your world.",
  },
  {
    icon: ImageIcon,
    title: "HD Texture Packs",
    description:
      "Crisp, high-resolution textures that make every block and biome feel new.",
  },
  {
    icon: Swords,
    title: "PvP Packs",
    description:
      "Low-distraction, high-performance packs built for competitive play.",
  },
  {
    icon: Map,
    title: "Survival Maps",
    description:
      "Curated maps for survival, from cozy starter islands to brutal challenge worlds.",
  },
  {
    icon: Dices,
    title: "Lucky Blocks",
    description:
      "Chaotic, fun add-ons that turn any playthrough into a surprise-filled run.",
  },
  {
    icon: Blocks,
    title: "Skyblock Resources",
    description:
      "Everything you need to start, optimize, and push your Skyblock progression.",
  },
];
