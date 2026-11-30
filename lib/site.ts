// Site-wide content and settings in one place, so text edits don't mean hunting through components.

export const SITE = {
  url: "https://michaeljaurigue.com",
  name: "Michael Jaurigue",
  short: "MJ",
  title: "Michael Jaurigue | Chicago Founder, Marketer and Artist",
  description:
    "Michael Jaurigue (MJ) is a Chicago founder: Sparky Steps pet care, MapDrop Digital local SEO and websites, art, and writing on applied wisdom.",
  tagline: "Chicago founder building in public",
  ogImage: "/og/default.png",
};

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/michaeljaurigue/" },
  { label: "Facebook", href: "https://www.facebook.com/mjaurigue" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mjaurigue/" },
  { label: "Medium", href: "https://medium.com/@jaurigue.michael" },
];

export const NAV = [
  { label: "About", href: "/about/" },
  { label: "Hire me", href: "/mapdrop-digital/" },
  { label: "Projects", href: "/work/" },
  { label: "Journal", href: "/journal/" },
  { label: "Arcade", href: "/arcade/" },
  { label: "Contact", href: "/contact/" },
];

/** Project pages (the storefronts), used on the Projects page and in the footer. */
export const PROJECT_PAGES = [
  { name: "MapDrop Digital", href: "/mapdrop-digital/", text: "My local SEO and website studio. Hire me here." },
  { name: "Sparky Steps", href: "/sparky-steps/", text: "The Chicago pet care company I founded in 2016." },
  { name: "The Philosophical Cypher", href: "/philosophical-cypher/", text: "Hip-hop meets philosophy, across every element." },
  { name: "Cue The Humans", href: "/cue-the-humans/", text: "A shared notebook on what it means to be human." },
  { name: "New Acropolis Chicago", href: "/new-acropolis/", text: "My philosophy school, every week for five-plus years." },
  { name: "The Gallery", href: "/gallery/", text: "Paintings and artwork by MJ." },
];

import storesJson from "./stores.json";

/** The storefronts on the homepage street (shared with scripts/build-scene.mjs). Each one is a door to a page. */
export const STORES = storesJson as {
  name: string; href: string; sub: string; body: string; trim: string; aw1: string; aw2: string; neon: string;
}[];

/** Buy Me a Coffee page. Paste your link here once your account exists; the tip button appears automatically. */
export const COFFEE_URL = "";

export const MENU = [
  { label: "New Game", hint: "About MJ", href: "/about/" },
  { label: "Hire Me", hint: "MapDrop Digital", href: "/mapdrop-digital/" },
  { label: "Continue", hint: "All projects", href: "/work/" },
  { label: "Arcade", hint: "Play Sparky Walk", href: "/arcade/" },
  { label: "Gallery", hint: "Artwork", href: "/gallery/" },
  { label: "Journal", hint: "Writing + interviews", href: "/journal/" },
  { label: "Party Up", hint: "Coffee, ideas, contact", href: "/contact/" },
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
