import eliteRetreat from "@/images/elite-retreat.jpg";
import filmShowreel from "@/images/film-showreel.jpg";
import gisouStarbucks from "@/images/gisou-starbucks.jpg";
import inclusionConference from "@/images/inclusion-conference.jpg";
import issAirview from "@/images/iss-airview.jpg";
import beforeThirty from "@/images/reels/before-thirty.jpg";
import dayInMyLife from "@/images/reels/day-in-my-life.jpg";
import juneNights from "@/images/reels/june-nights.jpg";
import mindBodyBusiness from "@/images/reels/mind-body-business.jpg";
import normalCareer from "@/images/reels/normal-career.jpg";
import recharge from "@/images/reels/recharge.jpg";
import trampoline from "@/images/reels/trampoline.jpg";
import yogurtBowl from "@/images/reels/yogurt-bowl.jpg";
import runwayRooms from "@/images/runway-rooms.jpg";
import type { Project, Reel } from "./types";

export const workIntro = {
  label: "Selected work",
  heading: "Clear stories. Stronger signals.",
  description:
    "A selection of work across social media, content marketing, creative production and brand storytelling.",
};

export const caseStudies: Project[] = [
  {
    title: "Inclusion By Default Conference",
    summary: "Building visibility for an important conversation.",
    disciplines: "Social Media Strategy · Content Marketing · Campaigns",
    href: "https://canva.link/3st2fc45ut19pxc",
    photo: { src: inclusionConference, alt: "Audience watching a presentation at the conference" },
  },
  {
    title: "Elite Retreat",
    summary: "Elevating a luxury experience through content.",
    disciplines: "Social Media · Content Strategy · Creative Direction",
    href: "https://canva.link/elite-retreat-portfolio",
    photo: { src: eliteRetreat, alt: "Outdoor group yoga class" },
  },
  {
    title: "Gisou x Starbucks Campaign",
    summary: "Reimagining the autumn ritual through a beauty and coffee collaboration.",
    disciplines: "Campaign Strategy · Creative Direction · Content Marketing",
    href: "https://canva.link/gisou-x-starbucks-honey-glow-campaign",
    photo: { src: gisouStarbucks, alt: "Three amber beauty bottles surrounded by honey, coffee and vanilla" },
  },
  {
    title: "Runway Rooms",
    summary: "Creating a presence worth checking into.",
    disciplines: "Social Media · Content · Brand Marketing",
    href: "https://www.instagram.com/reel/DZf-u7SsWfk/",
    photo: { src: runwayRooms, alt: "Speaker addressing an audience from a lectern" },
  },
  {
    title: "ISS Airview",
    summary: "Building a digital presence from the ground up.",
    disciplines: "Website design · LinkedIn strategy · Content marketing",
    href: "https://canva.link/5uowa8ozlwsclp0",
    photo: { src: issAirview, alt: "Audience facing a speaker and a large screen" },
  },
];

export const fullCaseStudy = {
  heading: "Explore the full case study",
  description: "View the complete project presentation",
  href: "https://canva.link/campaing-case-studies",
};

export const film = {
  heading: "Film & Post-Production",
  href: "https://drive.google.com/file/d/10JN39lyCUCoazW83kUFs7MbxUBr7h4Kf/view?usp=sharing",
  photo: { src: filmShowreel, alt: "Every Frame Counts: the film editing showreel of Maitreyee Mukherjee" },
};

export const shortForm = { heading: "Short-Form Content" };

export const reels: Reel[] = [
  {
    href: "https://www.instagram.com/reel/DYuqDA1g9Uk/",
    photo: { src: yogurtBowl, alt: "Reel: Just a girl and her favourite yogurt bowl" },
  },
  {
    href: "https://www.instagram.com/reel/DZStImWgAgz/",
    photo: { src: juneNights, alt: "Reel: It’s almost late nights in the middle of June" },
  },
  {
    href: "https://www.instagram.com/reel/Dcg-U66OsiW/",
    photo: { src: recharge, alt: "Reel: You found your new favourite way to recharge" },
  },
  {
    href: "https://www.instagram.com/reel/DdmZdWguCwP/",
    photo: { src: trampoline, alt: "Reel: Outdoor trampoline fitness class" },
  },
  {
    href: "https://www.instagram.com/reel/DdmSTimOKn-/",
    photo: { src: normalCareer, alt: "Reel: I really don’t want a normal career" },
  },
  {
    href: "https://www.instagram.com/reel/Dc_wSQqO8VT/",
    photo: { src: mindBodyBusiness, alt: "Reel: Mind, body, business" },
  },
  {
    href: "https://www.instagram.com/p/Dd63QYquL6r/",
    photo: { src: beforeThirty, alt: "Reel: 100 things that I want to do before I turn 30, episode 2" },
  },
  {
    href: "https://www.instagram.com/reel/DXSC_48iO1C/",
    photo: { src: dayInMyLife, alt: "Reel: A day in my life as a 9 to 5 marketing girlie in the UK" },
  },
];
