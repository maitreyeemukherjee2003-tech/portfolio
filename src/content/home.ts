import eliteRetreat from "@/images/elite-retreat.jpg";
import heroPhoto from "@/images/maitreyee-hero.jpg";
import aboutPhoto from "@/images/maitreyee-laptop.jpg";
import runwayRooms from "@/images/runway-rooms.jpg";
import { discoveryCallHref } from "./site";
import type { Feature, ProcessStep, Project, Stat } from "./types";

export const hero = {
  marquee: "A considered presence. Built for momentum.",
  label: "For founders & growing brands",
  heading: "I help ambitious brands turn attention into momentum.",
  intro:
    "Social media strategy, scroll-stopping content and short-form video that turn your online presence into a place people want to return to.",
  primaryAction: { label: "Start a conversation", href: "/contact" },
  secondaryAction: { label: "View selected work", href: "/work" },
  photo: {
    src: heroPhoto,
    alt: "Maitreyee working at a laptop, surrounded by handwritten notes about creative strategy, film and storytelling",
  },
};

export const discoveryCall = {
  heading: "Let’s build something meaningful",
  description:
    "Whether you need a clearer marketing strategy, stronger content or creative direction, let’s talk about what your brand needs next.",
  action: { label: "Book a Discovery Call", href: discoveryCallHref },
  note: "Complimentary 30-minute conversation",
};

export const results = {
  heading: "Good content is measurable.",
  description:
    "From growing audiences to launching campaigns, my work combines strategy, content, and creative production with results you can actually measure.",
};

export const stats: Stat[] = [
  { value: "109%", label: "Organic website traffic growth" },
  { value: "108", label: "RSVPs generated for a targeted event campaign" },
  { value: "380", label: "Campaign registrations for a new studio membership launch" },
];

export const services = {
  label: "Services",
  heading: "The work, without the fluff.",
  description:
    "Flexible support for brands that need a clearer strategy, stronger content or creative direction that actually moves things forward.",
};

export const features: Feature[] = [
  {
    tag: "Strategy",
    title: "Social strategy",
    description: "A clear editorial direction, designed around what your audience needs to hear next.",
    illustration: "contentRoadmap",
  },
  {
    tag: "Direction",
    title: "Content & Creative Direction",
    description:
      "From the initial idea to the final asset, I shape content that feels considered, distinctive and true to your brand.",
    illustration: "ideaToAsset",
  },
  {
    tag: "Content",
    title: "Short-form video",
    description:
      "Concepting, filming and editing short-form content designed to capture attention and keep people watching.",
    illustration: "filmToPhone",
  },
];

export const work = {
  label: "Selected work",
  heading: "Creative work across film, content and campaigns.",
  allWork: { label: "View all work", href: "/work" },
};

export const projects: Project[] = [
  {
    title: "Making everyday expertise feel essential",
    disciplines: "Content strategy • Reels direction • Community growth",
    href: "https://canva.link/elite-retreat-portfolio",
    photo: { src: eliteRetreat, alt: "Outdoor group yoga class at Elite Retreat" },
  },
  {
    title: "Creating a space worth showing up for",
    disciplines: "Content creation • Social media • Brand storytelling",
    href: "https://www.instagram.com/reel/DZf-u7SsWfk/",
    photo: { src: runwayRooms, alt: "Speaker addressing an audience at Runway Rooms" },
  },
];

export const venture = {
  label: "Building something new",
  heading: "Meet NUV.",
  description:
    "NUV is a platform built for the creator economy, designed to make it easier for creatives to connect, showcase their work and discover new opportunities.",
  action: { label: "Discover NUV", href: "https://joinnuv.com/" },
};

export const process = {
  label: "How we work",
  heading: "Good marketing starts with understanding",
};

export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    description: "I’ll learn about your business, audience, goals, and what is already working.",
  },
  { title: "Shape", description: "We build a direction that gives every post and video a job to do." },
  { title: "Create", description: "We publish, learn and keep making the work stronger." },
];

export const about = {
  label: "About Maitreyee",
  heading: "Thoughtful storytelling. Creative thinking. Marketing with purpose.",
  paragraphs: [
    "I’m Maitreyee, a social media and content marketing specialist with a background in creative production and film. I work with founders, brands and growing businesses to turn ideas into clear strategies, engaging content and stories people actually want to pay attention to.",
    "From shaping content direction to producing short form video and building stronger digital presence, I bring together strategy, creativity and a hands-on understanding of what makes content connect.",
  ],
  photo: { src: aboutPhoto, alt: "Maitreyee working on a laptop in a café" },
  action: { label: "More about me", href: "/about" },
};

export const contact = {
  label: "Let’s make your presence count",
  heading: "Ready when you are.",
  description: "Have a launch, a shift, or an idea that needs a clearer voice? Let’s talk.",
  action: { label: "Say hello", href: "/contact" },
};
