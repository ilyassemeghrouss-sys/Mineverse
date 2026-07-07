import { Blocks } from "lucide-react";
import { DiscordIcon, YoutubeIcon, TwitterIcon } from "@/components/ui/SocialIcons";

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const socials = [
  { label: "Discord", icon: DiscordIcon, href: "#" },
  { label: "YouTube", icon: YoutubeIcon, href: "#" },
  { label: "Twitter", icon: TwitterIcon, href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-surface/40">
      <div className="section-container flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        {/* Logo + blurb */}
        <div className="max-w-xs">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary shadow-glow">
              <Blocks className="h-5 w-5 text-white" />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">
              Mine<span className="text-primary">Verse</span>
            </span>
          </div>
          <p className="text-sm text-muted">
            Everything Minecraft in one place — mods, texture packs, maps, and
            more, all in one hub.
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-3">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-white/70">
            Explore
          </span>
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social icons */}
        <div className="flex flex-col gap-3">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-white/70">
            Community
          </span>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-muted transition-all hover:border-primary/40 hover:text-primary hover:shadow-glow"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <p className="section-container text-center text-xs text-muted">
          © {year} MineVerse. Not affiliated with Mojang Studios or Microsoft.
          Minecraft is a trademark of Mojang Synergies AB.
        </p>
      </div>
    </footer>
  );
}
