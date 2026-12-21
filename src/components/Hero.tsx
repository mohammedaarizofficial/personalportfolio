import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import Button from "./Button";
import profileBanner from "../assets/profileedited.png";

const ease = [0.25, 1, 0.5, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const INDEX = [
  { n: "01", title: "The Daily.", meta: "Everyday news app" },
  { n: "02", title: "FinanceTracker", meta: "Track money daily" },
  { n: "03", title: "Aperture", meta: "Real-time chat app" },
];

function Hero() {
  return (
    <section id="home" className="relative pt-16">
      <div className="container-page relative grid min-h-[min(calc(100svh-184px),760px)] items-center gap-10 py-12 lg:grid-cols-[1.15fr_1fr] lg:py-8">
        <div className="relative z-10">
          <motion.div {...rise(0.05)} className="label flex items-center gap-3 text-ink-2">
            <span className="h-2 w-2 rounded-full bg-signal" />
            Portfolio
          </motion.div>

          <motion.h1
            {...rise(0.12)}
            className="mt-6 text-[clamp(3.25rem,9.5vw,8.5rem)] leading-[0.92] font-medium tracking-[-0.045em]"
          >
            Mohammed
            <br />
            Aariz<span className="text-signal">.</span>
          </motion.h1>

          <motion.p {...rise(0.22)} className="mt-8 max-w-[34ch] text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug text-ink">
            Full-stack developer and Formula 1 enthusiast.
          </motion.p>
          <motion.p {...rise(0.28)} className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink-2">
            I build modern, interactive, performance-driven digital experiences, from real-time chat to finance
            tracking and news.
          </motion.p>

          <motion.div {...rise(0.36)} className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#work" variant="solid">
              View work
              <ArrowDown size={16} strokeWidth={1.5} />
            </Button>
            <Button href="#contact" variant="outline">
              Contact
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative -mr-5 md:-mr-8 lg:mr-[calc((100vw-min(100vw,1280px))/-2-32px)]"
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <img
                src={profileBanner}
                alt="Portrait of Mohammed Aariz"
                className="ml-auto block mix-blend-multiply h-auto w-[min(100%,560px)] select-none lg:ml-0 lg:w-full lg:max-w-[640px]"
              />
            </TooltipTrigger>
            <TooltipContent
              sideOffset={8}
              className="rounded-md bg-ink px-3 py-1.5 text-sm text-paper"
              arrowClassName="bg-ink fill-ink"
            >
              Hi
            </TooltipContent>
          </Tooltip>
        </motion.div>
      </div>

      {/* index strip */}
      <div className="border-y border-ink/10 bg-paper-raised">
        <div className="container-page grid grid-cols-1 sm:grid-cols-3">
          {INDEX.map((item, i) => (
            <a
              key={item.n}
              href="#work"
              className={`group flex items-baseline gap-4 py-5 transition-colors hover:bg-paper-sunk/60 sm:px-6 sm:first:pl-0
              ${i > 0 ? "border-t border-ink/10 sm:border-l sm:border-t-0" : ""}`}
            >
              <span className="label text-signal">{item.n}</span>
              <span className="flex flex-col">
                <span className="text-base font-medium">{item.title}</span>
                <span className="text-sm text-ink-2">{item.meta}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
