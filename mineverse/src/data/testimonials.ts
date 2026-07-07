export interface Testimonial {
  name: string;
  handle: string;
  quote: string;
  rating: number;
  // Initial letter used for the placeholder avatar. Swap AvatarPlaceholder
  // for a real <Image> once you have actual user avatars/screenshots.
  avatarSeed: string;
}

/**
 * PLACEHOLDER TESTIMONIALS
 * ------------------------
 * Everything in this file is placeholder/sample content for layout purposes
 * only — these are NOT real users, real quotes, or real ratings.
 * Replace every entry below with genuine testimonials you've actually
 * collected (e.g. real Discord messages, real comments, real reviews)
 * before this goes live. Do not present fabricated reviews as real.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Sample User 1", // PLACEHOLDER — replace with a real name/handle
    handle: "@placeholder_user1",
    quote: "Replace this with a real quote from an actual user.", // PLACEHOLDER
    rating: 5,
    avatarSeed: "A",
  },
  {
    name: "Sample User 2", // PLACEHOLDER — replace with a real name/handle
    handle: "@placeholder_user2",
    quote: "Replace this with a real quote from an actual user.", // PLACEHOLDER
    rating: 5,
    avatarSeed: "B",
  },
  {
    name: "Sample User 3", // PLACEHOLDER — replace with a real name/handle
    handle: "@placeholder_user3",
    quote: "Replace this with a real quote from an actual user.", // PLACEHOLDER
    rating: 5,
    avatarSeed: "C",
  },
];
