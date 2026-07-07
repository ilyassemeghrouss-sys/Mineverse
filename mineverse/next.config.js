/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Using local/public assets only. Add remote patterns here if you
    // later serve gallery/testimonial images from a CDN.
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
