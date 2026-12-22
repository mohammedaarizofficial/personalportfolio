import theDaily from "./assets/Thedaily.webp";
import financeTracker from "./assets/FinanceTracker.png";
import aperture from "./assets/Aperture.webp";
import adnoc from "./assets/adnocinternship.jpg";
import mhre from "./assets/MHREinternship.png";
import reactBasics from "./assets/reactbasicscert.png";
import frontendIntro from "./assets/Introtofrontendcert.png";
import javascript from "./assets/programmingwithjscert.png";

export interface Project {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface Document {
  title: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: "The Daily",
    description:
      "A news reader with top headlines and a full feed from sources around the world. Search by topic and sort by latest.",
    image: theDaily,
    imageAlt: "The Daily home page showing a grid of news stories",
    href: "https://newsapp-three-zeta.vercel.app/",
  },
  {
    title: "Finance Tracker",
    description:
      "Log income and expenses, then see your balance, a timeline of money in and out, and spending by category.",
    image: financeTracker,
    imageAlt: "Finance Tracker dashboard with income, expenses and charts",
    href: "https://financetracker-wine.vercel.app/",
  },
  {
    title: "Aperture",
    description:
      "A real-time chat app. Log in and pick your conversations back up where you left them.",
    image: aperture,
    imageAlt: "Aperture log-in screen",
    href: "https://chattoday-theta.vercel.app/",
  },
];

export const internships: Document[] = [
  { title: "ADNOC internship", image: adnoc },
  { title: "Ministry of Human Resources and Emiratisation internship", image: mhre },
];

export const certificates: Document[] = [
  { title: "React Basics", image: reactBasics },
  { title: "Introduction to Front-End Development", image: frontendIntro },
  { title: "Programming with JavaScript", image: javascript },
];

export const links = {
  email: "mohd.aariz.official@gmail.com",
  github: "https://github.com/mohammedaarizofficial",
  linkedin: "https://www.linkedin.com/in/mohammedaariz/",
  instagram: "https://www.instagram.com/mohd.aarizzz/?hl=en",
  resume: "/MohammedAarizResumeCommon.pdf",
};
