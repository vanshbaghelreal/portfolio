import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import "@/styles/hero.css";
import "@/styles/navigation.css";
import "@/styles/loading.css";
import "@/styles/cinematic-loader.css";
import "@/styles/theme-transitions.css";
import "@/styles/motion.css";
import { profile } from "@/content/profile";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ThemeTransition } from "@/components/theme/theme-transition";
import { CinematicPreloader } from "@/components/loading/cinematic-preloader";
import { LoadingProvider } from "@/components/loading/loading-provider";
import { RouteTransition } from "@/components/loading/route-transition";
import { ExperienceProvider } from "@/components/motion/experience-provider";
import { MotionCoordinator } from "@/components/motion/motion-coordinator";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { PageTransition } from "@/components/motion/page-transition";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { HashScroller } from "@/components/layout/hash-scroller";
import { CommandPalette } from "@/components/ui/command-palette";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const siteUrl = profile.siteUrl.replace(/\/$/, "");
const title = "Vansh Baghel — Developer & Creative Technologist";
const description =
  "Vansh Baghel is an independent developer and creative technologist exploring software engineering, cybersecurity, entrepreneurship and digital experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Vansh Baghel",
  },
  description,
  applicationName: "Vansh Baghel — Portfolio",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Vansh Baghel",
    "developer",
    "creative technologist",
    "full-stack developer",
    "cybersecurity",
    "SanrakX",
    "Trazofy",
    "portfolio",
    "India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Vansh Baghel",
    title,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Vansh Baghel — Developer & Creative Technologist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#090909" },
  ],
};

const initScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var t=localStorage.getItem('vb-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}r.dataset.theme=t;}catch(e){r.dataset.theme=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}try{var m=localStorage.getItem('vb-motion');var reduce=m!==null?m==='true':window.matchMedia('(prefers-reduced-motion: reduce)').matches;r.dataset.reducedMotion=String(reduce);}catch(e){var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r.dataset.reducedMotion)r.dataset.reducedMotion=String(reduce);}try{r.dataset.intro=localStorage.getItem('vb-intro-seen')==='4'?'short':'full';}catch(e){r.dataset.intro='full';}r.dataset.experience='loading';})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: "Independent Developer & Creative Technologist",
  description: profile.about,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Software engineering",
    "Full-stack web development",
    "Cybersecurity",
    "Creative technology",
    "Entrepreneurship",
  ],
  sameAs: [
    profile.socials.github,
    profile.socials.linkedin,
    profile.socials.sanrakx,
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <noscript>
          <style>{`.preloader,.website-preloader,.cinematic-loader{display:none!important}`}</style>
        </noscript>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <ThemeProvider>
          <ExperienceProvider>
            <LoadingProvider>
              <CinematicPreloader />
              <CustomCursor />
              <Navbar />
              <PageTransition>{children}</PageTransition>
              <Footer />
              <CommandPalette />
              <RouteTransition />
              <ThemeTransition />
              <MotionCoordinator />
              <SmoothScroll />
              <HashScroller />
              <div className="grain" aria-hidden="true" />
            </LoadingProvider>
          </ExperienceProvider>
        </ThemeProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
