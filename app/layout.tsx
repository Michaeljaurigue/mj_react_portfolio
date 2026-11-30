import type { Metadata, Viewport } from "next";
import "./globals.css";
import { pixel, pixelSans, reading } from "./fonts";
import Hud from "@/components/Hud";
import Footer from "@/components/Footer";
import { SITE, SOCIALS } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: SITE.ogImage, alt: "Michael Jaurigue" }],
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: [SITE.ogImage] },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = { themeColor: "#141127", width: "device-width", initialScale: 1 };

// Structured data so Google understands who MJ is and which profiles are his.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: "MJ",
  url: SITE.url,
  image: `${SITE.url}${SITE.ogImage}`,
  jobTitle: "Founder",
  address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" },
  worksFor: [
    { "@type": "Organization", name: "Sparky Steps", url: "https://sparkysteps.com/" },
    { "@type": "Organization", name: "MapDrop Digital", url: "https://mapdropdigital.com/" },
  ],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Roosevelt University" },
    { "@type": "CollegeOrUniversity", name: "Columbia Southern University" },
  ],
  sameAs: SOCIALS.map((s) => s.href),
};

// Runs before first paint: returning visitors this session skip the title screen with no flash.
const skipTitleScript = `try{if(sessionStorage.getItem('mj-started')==='1')document.documentElement.classList.add('started')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${pixelSans.variable} ${reading.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skipTitleScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Hud />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
