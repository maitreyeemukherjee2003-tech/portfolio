import type { ProcessStep, Service, ServicePackage } from "./types";

export const servicesIntro = {
  label: "Services",
  heading: "Strategy, content and direction for brands ready to be seen.",
  description:
    "I help founders and growing brands turn ideas into clear social strategies, stronger content and a presence people actually want to engage with.",
  actions: [
    { label: "Start a conversation", href: "/contact" },
    { label: "View my case studies", href: "/work" },
  ],
  marquee: "Strategy. Content. Direction.",
};

export const serviceList = {
  label: "What I do",
  heading: "Not more content. Better direction.",
  description:
    "Every brand needs a different level of support. Whether you need clarity before you start posting, a stronger content system or ongoing creative direction, I work with you to build something that makes sense for where your business is now.",
};

export const serviceItems: Service[] = [
  {
    title: "Social Media Strategy",
    description:
      "A clear direction for your online presence, built around your audience, business goals and what makes your brand worth paying attention to.",
    includes: [
      "Brand and social media audit",
      "Content pillars",
      "Audience research",
      "Competitor research",
      "Platform strategy",
      "Growth opportunities",
    ],
  },
  {
    title: "Content Strategy & Planning",
    description:
      "Turn scattered ideas into a structured content system that makes creating and showing up consistently much easier.",
    includes: [
      "Monthly content planning",
      "Content calendars",
      "Campaign ideas",
      "Reel and short-form concepts",
      "Captions and messaging direction",
    ],
  },
  {
    title: "Short-Form Content",
    description:
      "Scroll-stopping video content designed to communicate clearly, hold attention and give your audience a reason to stay.",
    includes: [
      "Reels and TikTok concepts",
      "Video editing",
      "Creative direction",
      "Hook development",
      "Storytelling and structure",
      "Repurposing existing footage",
    ],
  },
  {
    title: "Content & Creative Direction",
    description: "For brands that need help shaping how their content looks, feels and communicates.",
    includes: [
      "Visual content direction",
      "Campaign concepts",
      "Creative ideas",
      "Shoot direction",
      "Brand storytelling",
      "Content references and moodboards",
    ],
  },
];

export const packageList = {
  label: "Ways to work together",
  heading: "Choose the level of support your brand needs.",
};

export const packages: ServicePackage[] = [
  {
    label: "Strategy only",
    name: "The Foundation",
    price: 295,
    monthly: false,
    audience:
      "For founders and businesses who know they need marketing direction but aren’t ready for ongoing support.",
    deliverables: [
      "60-minute discovery session",
      "Social media and content audit",
      "Audience and competitor research",
      "Brand positioning and messaging direction",
      "3–5 content pillars",
      "30-day content roadmap",
      "10 tailored content ideas",
      "Prioritised action plan",
      "Strategy handover call",
    ],
    exclusions: "No ongoing posting or content production included.",
  },
  {
    label: "Strategy + execution",
    name: "The Content System",
    price: 550,
    monthly: true,
    audience: "For growing brands that need a consistent content presence supported by a clear strategy.",
    deliverables: [
      "Monthly content strategy and planning",
      "8 content assets per month",
      "Up to 4 short-form video edits",
      "Captions and messaging",
      "Creative direction",
      "Scheduling on one platform",
      "Monthly performance review",
      "Monthly planning call",
      "One revision round",
    ],
    exclusions: "Client supplies footage and brand assets. No filming or community management included.",
  },
  {
    label: "Ongoing partnership",
    name: "The Creative Marketing Partner",
    price: 950,
    monthly: true,
    audience:
      "For brands that want an external creative marketing partner to help plan, produce and refine their digital presence.",
    deliverables: [
      "Ongoing marketing and content strategy",
      "Monthly campaign planning",
      "Up to 12 content assets",
      "Up to 6 short-form video edits",
      "Creative direction and copywriting",
      "Content scheduling across up to 2 platforms",
      "Monthly analytics and recommendations",
      "Monthly strategy call",
      "Content repurposing",
      "Two rounds of revisions",
    ],
    exclusions:
      "Paid media, filming, extensive community management and additional channels are scoped separately.",
  },
];

export const customSupport = {
  label: "Need something different?",
  heading: "Not every brief fits neatly into a package.",
  description:
    "If you need support with a campaign, launch, specific project or something more tailored, I also offer flexible creative and marketing support based on what your business actually needs.",
  action: { label: "Start a conversation", href: "/contact" },
};

export const servicesProcess = {
  label: "How we work",
  heading: "A simple process, built around your business.",
};

export const servicesProcessSteps: ProcessStep[] = [
  {
    title: "Listen",
    description: "We start with your business, your goals, your audience and where you currently feel stuck.",
  },
  { title: "Shape", description: "I turn those insights into a clear strategy, direction and plan." },
  {
    title: "Build",
    description: "We create, refine and develop content that supports where your brand is going.",
  },
];

export const servicesClosing = {
  heading: "Good work starts with a good conversation.",
  action: { label: "Start a conversation", href: "/contact" },
};
