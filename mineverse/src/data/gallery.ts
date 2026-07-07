export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  // Gradient used as a placeholder visual until real screenshots are added.
  gradient: string;
}

// NOTE: These use CSS gradients as stand-ins for real screenshots.
// Swap `gradient` usage in GalleryCard for a real <Image src="..."> once
// you have actual capture assets in /public/images.
export const galleryItems: GalleryItem[] = [
  {
    id: "landscape-1",
    title: "Golden Plains",
    category: "Landscapes",
    gradient: "from-amber-500/40 via-emerald-600/30 to-sky-500/30",
  },
  {
    id: "shaders-1",
    title: "Dynamic Shaders",
    category: "Shaders",
    gradient: "from-orange-500/40 via-purple-600/30 to-blue-600/30",
  },
  {
    id: "castle-1",
    title: "Highland Fortress",
    category: "Castles",
    gradient: "from-slate-500/40 via-zinc-600/30 to-emerald-600/20",
  },
  {
    id: "pvp-1",
    title: "Arena Clash",
    category: "PvP",
    gradient: "from-red-600/40 via-orange-500/30 to-amber-500/20",
  },
  {
    id: "nether-1",
    title: "Nether Wastes",
    category: "Nether",
    gradient: "from-red-700/40 via-rose-600/30 to-orange-600/30",
  },
  {
    id: "end-1",
    title: "The End",
    category: "End",
    gradient: "from-purple-700/40 via-fuchsia-600/30 to-indigo-600/30",
  },
];
