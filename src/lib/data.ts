export const personal = {
  name: "Anurag Singh",
  handle: "oval",
  tagline: "Builder • Engineer",
  email: "oval17.contact@gmail.com",
  location: "India",
  social: {
    github: "https://github.com/Oval17",
    twitter: "https://x.com/Oval170",
    youtube: "https://youtube.com/@ovalcodes",
    instagram: "https://www.instagram.com/oval.codes/",
    linkedin: "https://www.linkedin.com/in/anurag-singh-118a3b43a",
    email: "mailto:oval17.contact@gmail.com",
  },
};

export const experience = [
  {
    company: "Oval Studio",
    role: "Builder in Chief",
    type: "Vibing",
    period: "Dec 2026 - Present",
    description:
      "Building apps, web apps, and personalised software end to end.",
  },
  {
    company: "TELUS Digital AI",
    role: "MTS-1",
    type: "Hybrid",
    period: "Jul 2026 - Nov 2026",
    description:
      "Core member of GTS Frontend Team, worked on integrating AI tools and Frontend.",
  },
  {
    company: "GSoC '26",
    role: "Open Source Contributor · Learning Unlimited",
    type: "Remote",
    period: "May 2026 - Aug 2026",
    description:
      "Bootstrapped and overhauled the frontend theming system, improving UI consistency, upgrading the component architecture, and modernising the overall frontend stack.",
  },
  {
    company: "TELUS Digital AI",
    role: "MTS Intern",
    type: "Hybrid",
    period: "Jul 2025 - Jun 2026",
    description:
      "Part of TELUS International's flagship team GTS, worked on the frontend. Shipped 9+ features and resolved 40+ bugs, including P0s, with oncall escalation handling.",
  },
  {
    company: "GSoC '24",
    role: "Open Source Contributor · SugarLabs",
    type: "Remote",
    period: "May 2024 - Aug 2024",
    description:
      "Worked on Sugar, SugarLabs' flagship education platform, porting and improving the experience on Raspberry Pi.",
  },
];

export const education = [
  {
    institution: "BITS Pilani",
    period: "Sept 2021 - May 2026",
    description:
      "Completed Master's in Physics and Bachelor's in Computer Science (Dual Degree).",
  },
];

export const books = [
  {
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    tagline: "The Japanese Secret to a Long and Happy Life",
    description:
      "Finding your reason for being, through the daily habits of Okinawa's longest-living people.",
    cover: "/books/ikigai.jpg",
    status: "reading" as const,
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    tagline: "Timeless Lessons on Wealth, Greed, and Happiness",
    description:
      "Why behaviour, not knowledge, decides most of our financial outcomes.",
    cover: "/books/psychology-of-money.jpg",
    status: "reading" as const,
  },
  {
    title: "1984",
    author: "George Orwell",
    tagline: "A Novel",
    description:
      "A surveillance state where history is rewritten and even thought is a crime.",
    cover: "/books/1984-orwell.jpg",
    status: "reading" as const,
  },
  {
    title: "How to Think Like Leonardo da Vinci",
    author: "Michael J. Gelb",
    tagline: "Seven Steps to Genius Every Day",
    description:
      "Seven of da Vinci's principles, from curiosity to sharp observation, turned into daily practice.",
    cover: "/books/how-to-think-like-leonardo.jpg",
    status: "read" as const,
  },
];

export const posts = [
  {
    slug: "gsoc-2026-final-submission",
    title: "Bootstrap 2 → 5: my GSoC '26 with Learning Unlimited",
    tagline: "Four phases, one theming system, and what happens after the coding period ends.",
    date: "Aug 2026",
    readTime: "9 min read",
  },
];

export const products = [
  {
    name: "Flow: Subscription Deck",
    logo: "flow" as const,
    tagline:
      "100% offline iOS subscription tracker with a tactile stacked card deck, billing calendar, and 3-day local renewal alerts.",
    status: "Live" as const,
    revenue: "$0",
    websiteHref: "https://getflowdeck.app",
    websiteLabel: "getflowdeck.app",
    appStoreHref:
      "https://apps.apple.com/us/app/flow-subscription-deck/id6845914365",
  },
];

export const extras = [
  {
    name: "Dice Roller 3D",
    icon: "dice" as const,
    tagline: "Roll realistic 3D d6, d12, and d20 dice with smooth animation — right in your browser.",
    tags: ["Chrome Extension"],
    href: "https://chromewebstore.google.com/detail/dice-roller-3d/pgmfjoabbcalpnfhcldghciflmbmffgd",
  },
];

export const projects = [
  {
    name: "PCD-viewer",
    icon: "point-cloud" as const,
    tagline: "3D point cloud visualization in the browser.",
    liveHref: "https://pcd-viewer.netlify.app/",
    codeHref: "https://github.com/Oval17/point-cloud-data-viewer",
  },
  {
    name: "konva-drawboard",
    icon: "canvas" as const,
    tagline: "A collaborative drawing board for the web.",
    liveHref: "https://konva-drawboard.netlify.app/",
    codeHref: "https://github.com/Oval17/konva-drawboard",
  },
  {
    name: "Corg-Labs",
    icon: "chip" as const,
    tagline: "30+ systems-programming projects in raw C.",
    liveHref: "https://github.com/Corg-Labs",
    codeHref: "https://github.com/Corg-Labs",
  },
  {
    name: "stagger-view",
    icon: "image-stack" as const,
    tagline: "Optimized image loading using service workers.",
    liveHref: "https://stagger-view.netlify.app/",
    codeHref: "https://github.com/Oval17/stagger-view",
  },
];
