//SEO DATA FILE
//Edit every value below - layout.tsx reads this file and reflects it
//into <title>, <meta>, Open Graph, Twitter cards, icons, and JSON-LD.
//You should not need to touch layout.tsx at all: change your SEO facts
//here and they propagate automatically.

export const seo = {
  //Basic identity
  siteName: "ScrollSequence Website Template - A Scroll Story",
  title: "ScrollSequence Website Template",
  titleTemplate: "%s | ScrollSequence Website",
  description:
    "An immersive, scroll-driven visual story. Every frame reveals itself as you scroll - smooth, cinematic, and built to carry any topic.",
  keywords: [
    "scroll animation",
    "scrollytelling",
    "cinematic website",
    "next.js template",
    "interactive story",
    "visual storytelling",
  ],
  author: "Omkar Ardekar",
  publisher: "Omkar Ardekar",

  //Canonical / URL info - replace with your real production domain
  siteUrl: "https://scrollsequence-website-template.vercel.app",
  canonicalPath: "https://scrollsequence-website-template.vercel.app",

  //Language / locale
  locale: "en_US",
  language: "en",

  //Open Graph
  ogImage: "https://scrollsequence-website-template.vercel.app/og-image.jpg", //put a 1200x630 image at public/og-image.jpg
  ogImageAlt: "ScrollSequence Website Template - A Scroll Story",
  ogType: "website",

  //Twitter / X
  twitterHandle: "@yourhandle",
  twitterCardType: "summary_large_image" as const,

  //Theming (used for <meta name="theme-color"> and manifest)
  themeColor: "#0B0B0C",
  backgroundColor: "#0B0B0C",

  //Icons - place matching files inside /public
  favicon: "https://scrollsequence-website-template.vercel.app/favicon.ico",
  appleTouchIcon:
    "https://scrollsequence-website-template.vercel.app/apple-touch-icon.png",
  icon192: "https://scrollsequence-website-template.vercel.app/icon-192.png",
  icon512: "https://scrollsequence-website-template.vercel.app/icon-512.png",
  manifest:
    "https://scrollsequence-website-template.vercel.app/site.webmanifest",

  //Robots
  robots: {
    index: true,
    follow: true,
  },

  //Structured data (JSON-LD) - merged into layout.tsx <head>
  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ScrollSequence Website Template - A Scroll Story",
    url: "https://example.com",
    description:
      "An immersive, scroll-driven visual story built with Next.js - smooth, cinematic, and adaptable to any topic.",
  },
};

export default seo;
