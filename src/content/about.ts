import portrait from "@/images/maitreyee-laptop.jpg";
import type { TextBlock } from "./types";

export const aboutIntro = {
  label: "About Maitreyee",
  heading: "Strategy, storytelling and a good eye for what makes people stop.",
};

export const biography = {
  photo: { src: portrait, alt: "Maitreyee working on a laptop in a café" },
  paragraphs: [
    "I’m Maitreyee Mukherjee, a social media and content marketing specialist with a background in creative production, filmmaking and visual storytelling.",
    "I work with founders, growing brands and ambitious businesses to turn ideas into content that feels clear, considered and worth paying attention to. My approach sits somewhere between strategy and creativity, because good content needs both.",
  ],
};

export const aboutBlocks: TextBlock[] = [
  {
    heading: "More than just the marketing.",
    paragraphs: [
      "My background in film and creative production has shaped the way I approach content. I think about the bigger picture, from the story a brand is telling to the smallest details that make a piece of content feel intentional.",
      "Alongside my marketing work, I’ve worked across creative production, social media, content strategy and post-production. That mix allows me to look at a brand from different angles and build content that is not just visually strong, but connected to a clear purpose.",
    ],
  },
  {
    heading: "What I care about.",
    paragraphs: [
      "I like brands with something real to say. I care about thoughtful ideas, strong visuals and content that doesn’t disappear into the scroll five seconds after someone sees it.",
      "When I’m not working on marketing, you’ll probably find me editing, developing film ideas or building something of my own.",
    ],
  },
];
