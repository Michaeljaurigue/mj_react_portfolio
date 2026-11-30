// Site-wide content and settings in one place, so text edits don't mean hunting through components.

export const SITE = {
  url: "https://michaeljaurigue.com",
  name: "Michael Jaurigue",
  short: "MJ",
  title: "Michael Jaurigue | Chicago Founder, Marketer and Artist",
  description:
    "Michael Jaurigue (MJ) is a Chicago founder: Sparky Steps pet care, MapDrop Digital local SEO and websites, art, and writing on applied wisdom.",
  tagline: "Chicago founder building in public",
  ogImage: "/img/img-michael-2.webp",
};

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/michaeljaurigue/" },
  { label: "Facebook", href: "https://www.facebook.com/mjaurigue" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mjaurigue/" },
  { label: "Medium", href: "https://medium.com/@jaurigue.michael" },
];

export const NAV = [
  { label: "About", href: "/about/" },
  { label: "Work", href: "/work/" },
  { label: "Arcade", href: "/arcade/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Journal", href: "/journal/" },
  { label: "Contact", href: "/contact/" },
];

/** The storefronts on the homepage street. Each one is a door to a section. */
export const STORES = [
  {
    name: "Sparky Steps", href: "/about/#sparky-steps", sub: "Pet care since 2016",
    body: "#E0643F", trim: "#9A3A22", aw1: "#FFB347", aw2: "#FFF6E6", neon: "#FFD25A",
  },
  {
    name: "MapDrop HQ", href: "/work/#mapdrop", sub: "Local SEO + websites",
    body: "#3E5BB8", trim: "#22336E", aw1: "#F28C38", aw2: "#FFF6E6", neon: "#FFB15A",
  },
  {
    name: "The Gallery", href: "/gallery/", sub: "Art by MJ",
    body: "#F2DDA4", trim: "#A88E54", aw1: "#2FB59A", aw2: "#FFF6E6", neon: "#5FF2D0",
  },
  {
    name: "The Library", href: "/journal/", sub: "Journal + interviews",
    body: "#8A5A3C", trim: "#4E3222", aw1: "#A65BD6", aw2: "#FFF6E6", neon: "#D9A6FF",
  },
  {
    name: "Cypher Stage", href: "/work/#cypher", sub: "Hip-hop x philosophy",
    body: "#2C2A44", trim: "#14131F", aw1: "#FF5C8A", aw2: "#2C2A44", neon: "#FF7AB0",
  },
] as const;

export const MENU = [
  { label: "New Game", hint: "About MJ", href: "/about/" },
  { label: "Continue", hint: "Projects + work", href: "/work/" },
  { label: "Arcade", hint: "Play Sparky Walk", href: "/arcade/" },
  { label: "Gallery", hint: "Artwork", href: "/gallery/" },
  { label: "Journal", hint: "Writing + interviews", href: "/journal/" },
  { label: "Mailbox", hint: "Contact", href: "/contact/" },
];

export const PROJECTS = [
  {
    id: "mapdrop", name: "MapDrop Digital", href: "https://mapdropdigital.com/", img: null,
    tags: "WordPress · Local SEO", text: "My digital marketing studio: local SEO and websites for small businesses and nonprofits.",
  },
  {
    id: "sparky", name: "Sparky Steps", href: "https://sparkysteps.com/", img: "/img/sparkysteps-michael-jaurigue-website.webp",
    tags: "Shopify · SEO", text: "I design, manage and maintain the website for my own pet care business.",
  },
  {
    id: "nac", name: "New Acropolis Chicago", href: "https://www.nachicago.org/", img: "/img/mj-nachicago.webp",
    tags: "Wix · UI/UX · SEO", text: "Website design, SEO and content for a nonprofit school of philosophy.",
  },
  {
    id: "cth", name: "Cue The Humans", href: "https://cuethehumans.com/", img: "/img/cuethehumans.webp",
    tags: "WordPress", text: "A just-for-fun philosophy blog and book club I run with friends.",
  },
  {
    id: "cypher", name: "The Philosophical Cypher", href: "https://philosophicalcypher.com/", img: null,
    tags: "WordPress", text: "Hip-hop meets philosophy. Articles and community covering every element of hip-hop.",
  },
  {
    id: "aroundtheus", name: "Around the US", href: "https://aroundtheuswithmj.netlify.app/", img: "/img/se-project-aroundtheus.webp",
    tags: "React · API · Node.js", text: "Add and delete photo cards, edit your profile picture and name.",
  },
  {
    id: "wtwr", name: "WTWR Weather Outfit App", href: "https://wtwrapp.netlify.app/", img: "/img/se-project-wtwr-react.webp",
    tags: "React · Express · MongoDB", text: "Recommends an outfit based on the weather, using a live weather API.",
  },
  {
    id: "coffee", name: "Practicum Coffee Shop", href: "https://michaeljaurigue.github.io/se_project_coffeeshop/", img: "/img/se-project-coffeeshop.webp",
    tags: "HTML · CSS · JavaScript", text: "Landing page for a fictional coffee shop.",
  },
];

export const DESIGNS = [
  { img: "/img/youtubethumbnail.webp", text: "YouTube thumbnail design" },
  { img: "/img/instasample.webp", text: "Instagram post sample" },
  { img: "/img/dinoman.webp", text: "Dino Man, made with AI and edited in Photoshop" },
  { img: "/img/bookmockup.webp", text: "Book mockup, designed and ready for print" },
  { img: "/img/seltzer.webp", text: "YouTube thumbnail for a seltzer taste test" },
  { img: "/img/sparkystepslogo.webp", text: "The original Sparky Steps logo" },
  { img: "/img/travel-hacks-1.webp", text: "YouTube thumbnail for a travel hacks video" },
  { img: "/img/goldengirl.webp", text: "Golden winged girl, made with AI and edited in Photoshop" },
];

export const CERTS = [
  { img: "/img/cert-1.webp", text: "Social media marketing: brand building, content strategy and paid ads on Facebook and Instagram." },
  { img: "/img/cert-2.webp", text: "Brand strategy: purpose, vision, positioning, customer personas and brand archetypes." },
  { img: "/img/cert-3.webp", text: "Google Ads: search, shopping and Performance Max campaigns, keyword research and conversion tracking." },
  { img: "/img/cert-6.webp", text: "Marketing psychology: consumer behavior and behavioral economics applied to pricing and content." },
  { img: "/img/base.webp", text: "BA in Social Entrepreneurship, Roosevelt University, Chicago." },
  { img: "/img/mbamarketing.webp", text: "MBA in Marketing, Columbia Southern University." },
];

export const ART = [
  { img: "/img/mj-artwork-1.webp", w: 1000, h: 1000, title: "Universal powers" },
  { img: "/img/mj-artwork-2.webp", w: 672, h: 672, title: "Fight the illusion" },
  { img: "/img/mj-artwork-3.webp", w: 1000, h: 1000, title: "The wilderness within and without" },
  { img: "/img/mj-artwork-4.webp", w: 1000, h: 1000, title: "Dancing in the forest" },
  { img: "/img/mj-artwork-5.webp", w: 1000, h: 1000, title: "Guy with a heart" },
  { img: "/img/mj-artwork-6.webp", w: 1000, h: 1000, title: "Lost, found, and drowned" },
  { img: "/img/mj-artwork-7.webp", w: 1000, h: 1000, title: "Power puff and cough" },
  { img: "/img/mj-artwork-8.webp", w: 1000, h: 1000, title: "Boom boom pow" },
  { img: "/img/mj-artwork-9.webp", w: 1000, h: 1000, title: "Floating in the clouds" },
];
