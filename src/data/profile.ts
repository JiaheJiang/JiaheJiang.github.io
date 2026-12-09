import { education } from "./experience";

export const degree = education[0];

export const researchInterests =
  "Machine learning and artificial intelligence, with a focus on multimodal and graph representation learning, robust and trustworthy AI, generative models, and applications in scientific discovery and healthcare.";

export const profile = {
  name: "Jiahe Jiang",
  location: "Vancouver, BC",
  email: "jiahe72@student.ubc.ca",
  github: "https://github.com/JiaheJiang",
  orcid: "https://orcid.org/0009-0000-6879-9320",
  linkedin: "https://www.linkedin.com/in/jiahecrystaljiang/",
  siteUrl: "https://jiahejiang.github.io",
  description: `${degree.title}, ${degree.org}. ${degree.date}. ${researchInterests}`
};

export const cvUrl = "/files/Jiahe_Fall_2026_CV.pdf";

export const navItems = [
  { href: "/research/", label: "Research" },
  { href: "/publications/", label: "Publications" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: cvUrl, label: "CV", newTab: true }
];

export const themes = [
  "multimodal and graph representation learning",
  "robust and trustworthy AI",
  "generative models",
  "applications in scientific discovery and healthcare"
];
