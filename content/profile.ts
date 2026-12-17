export type NavItem = {
  id: string;
  index: string;
  label: string;
  href: string;
};

export const profile = {
  name: "Vansh Baghel",
  firstName: "Vansh",
  lastName: "Baghel",
  initials: "VB",
  role: "Independent Developer & Creative Technologist",
  eyebrow: "INDEPENDENT DEVELOPER / CREATIVE TECHNOLOGIST",
  headline: ["VANSH", "BAGHEL."],
  primaryHeadline: "Engineering ideas into reality.",
  secondaryHeadline:
    "I build software, explore security, and create digital experiences.",
  about:
    "I'm Vansh, an independent developer and creative technologist exploring the intersection of software engineering, cybersecurity, entrepreneurship and creativity.",
  philosophy: "Stay curious. Build with purpose.",
  location: "India",
  timezone: "Asia/Kolkata",
  // Set NEXT_PUBLIC_SITE_URL in production before publishing.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vanshbaghel.dev",
  // Set NEXT_PUBLIC_CONTACT_EMAIL only after the inbox is verified.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  portrait: {
    src: "/images/hero-portrait.png",
    alt: "Portrait of Vansh Baghel",
    width: 1086,
    height: 1448,
  },
  socials: {
    github: "https://github.com/vanshbaghelreal",
    linkedin: "https://www.linkedin.com/in/vanshbaghel",
    sanrakx: "https://www.sanrakx.in/",
    trazofy: "https://trazofy.in/",
  },
} as const;

export const navigation: NavItem[] = [
  { id: "work", index: "01", label: "Work", href: "/#work" },
  { id: "expertise", index: "02", label: "Skills", href: "/#expertise" },
  { id: "about", index: "03", label: "About", href: "/#about" },
  { id: "journey", index: "04", label: "Experience", href: "/#journey" },
  { id: "lab", index: "05", label: "Lab", href: "/#lab" },
];

export const footerNavigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "Expertise", href: "/#expertise" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/#journey" },
  { label: "Lab", href: "/lab" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy", href: "/privacy" },
];
