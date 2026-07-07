# MineVerse

Everything Minecraft in One Place — a modern, animated, dark-themed
Next.js site for showcasing Minecraft resources (mods, texture packs,
maps, shaders, skins).

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations, parallax, scroll reveals)
- **Lucide Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout, fonts, SEO metadata
    page.tsx           # Assembles all sections
    globals.css        # Base styles, custom scrollbar, shared utility classes
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      Hero.tsx
      Features.tsx
      Gallery.tsx
      Stats.tsx
      Testimonials.tsx
      Faq.tsx
      CtaBanner.tsx
    ui/
      Button.tsx          # Every CTA calls openLocker()
      SectionHeading.tsx
      Particles.tsx
      AnimatedCounter.tsx
      SocialIcons.tsx
  data/
    features.ts
    gallery.ts
    stats.ts             # PLACEHOLDER values — see TODOs inside
    testimonials.ts      # PLACEHOLDER content — see TODOs inside
    faq.ts
  lib/
    locker.ts             # openLocker() — wire up your destination here
```

## Before You Publish — Required Edits

This project ships with clearly marked placeholder content that **must**
be replaced before going live:

1. **`src/lib/locker.ts`** — `openLocker()` is a stub. Replace its body
   with your actual destination logic.
2. **`src/data/stats.ts`** — all counter values are placeholder `0`s.
   Replace with real, verifiable numbers once you have them.
3. **`src/data/testimonials.ts`** — all names/quotes are placeholder
   sample content. Replace with genuine testimonials you've actually
   collected.
4. **`src/data/gallery.ts`** — gallery cards currently use CSS gradients
   as visual placeholders. Swap in real screenshots via `next/image`
   once you have capture assets in `/public/images`.

## Customization

- Brand colors live in `tailwind.config.ts` under `theme.extend.colors`.
- Fonts (Poppins/Inter) are loaded via `next/font/google` in
  `src/app/layout.tsx`.
- All call-to-action buttons route through the shared `<Button />`
  component, which calls `openLocker()` — there are no direct links to
  edit individually.
