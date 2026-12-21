import theDaily from "../assets/Thedaily.webp";
import financeTracker from "../assets/FinanceTracker.png";
import aperture from "../assets/Aperture.webp";
import { ArrowUpRight } from "lucide-react";
import Projectcard from "./Projectcard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const PROJECTS = [
  { image: theDaily, title: "The Daily.", description: "Everyday news app", link: "https://newsapp-three-zeta.vercel.app/" },
  { image: financeTracker, title: "FinanceTracker", description: "Track money daily", link: "https://financetracker-wine.vercel.app/" },
  { image: aperture, title: "Aperture", description: "Real-time chat app", link: "https://chattoday-theta.vercel.app/" },
];

function Worksection() {
  return (
    <section id="work" className="bg-carbon py-24 text-snow md:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading index="S1" label="Selected work" title="Work" tone="dark" />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="md:last:col-span-2 lg:last:col-span-1">
              <Projectcard {...p} index={`0${i + 1}`} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[60ch] text-base leading-relaxed text-snow-2">
            There are many other projects, but these focus on the stack I work with and were built end to end by me.
            Find more on my GitHub profile.
          </p>
          <a
            href="https://github.com/mohammedaarizofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-snow px-6 font-medium text-carbon
            transition-[background-color,color,transform] duration-200 hover:bg-signal hover:text-white active:scale-[0.97] md:self-auto"
          >
            GitHub profile
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default Worksection;
