import { FaBookOpen, FaWallet, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
export const projects = [
  {
    id: 1,
    title: "English Janala",
    description:
      "An interactive vocabulary learning platform built with Programming Hero.",
    image: "/images/english janala.png",
    logo: <FaBookOpen />,
    liveIcon: <FaExternalLinkAlt />,
    githubIcon: <FaGithub />,
    liveLink: "https://rabiul-hossain5761.github.io/Vocabulary-project/",
    githubLink: "https://github.com/Rabiul-Hossain5761/Vocabulary-project",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Payoo System",
    description:
      "A simple transaction management application with different transaction types.",
    image: "/images/payoo system.png",
    logo: <FaWallet />,
    liveIcon: <FaExternalLinkAlt />,
    githubIcon: <FaGithub />,
    liveLink: "https://rabiul-hossain5761.github.io/Payoo-system/index.html",
    githubLink: "https://github.com/Rabiul-Hossain5761/Payoo-system",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "GitHub Issues Tracker",
    description:
      "A responsive issue tracking application with login, issue filtering and modal functionality.",
    image: "/images/github issues tracker.png",
    logo: <FaGithub />,
    liveIcon: <FaExternalLinkAlt />,
    githubIcon: <FaGithub />,
    liveLink: "https://rabiul-hossain5761.github.io/GitHub-Issues-Tracker/",
    githubLink: "https://github.com/Rabiul-Hossain5761/GitHub-Issues-Tracker",
    technologies: ["React", "Tailwind CSS", "API"],
  },
];