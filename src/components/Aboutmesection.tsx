import adnoc from "../assets/adnocinternship.jpg";
import sharjah from "../assets/MHREinternship.png";
import reactBasics from "../assets/reactbasicscert.png";
import intro from "../assets/Introtofrontendcert.png";
import programming from "../assets/programmingwithjscert.png";
import EmblaCarousel from "./EmblaCarousel";
import type { Slide } from "./EmblaCarousel";
import type { EmblaOptionsType } from "embla-carousel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const OPTIONS: EmblaOptionsType = { loop: true, align: "start" };
const SLIDES: Slide[] = [
  { src: adnoc, title: "ADNOC internship", kind: "Internship" },
  { src: sharjah, title: "Ministry of Human Resources and Emiratisation", kind: "Internship" },
  { src: reactBasics, title: "React Basics", kind: "Certificate" },
  { src: intro, title: "Introduction to Front-End Development", kind: "Certificate" },
  { src: programming, title: "Programming with JavaScript", kind: "Certificate" },
];

function Aboutmesection() {
  return (
    <section id="aboutme" className="py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading index="S2" label="Background" title={<>About me</>} />
            <p className="mt-10 text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.25] tracking-[-0.015em]">
              I’m a full-stack developer focused on building modern, interactive, and performance-driven digital
              experiences.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 text-[1.0625rem] leading-relaxed text-ink-2 lg:pt-[7.25rem]">
            <p>
              From real-time chat platforms to finance trackers and news applications, I enjoy creating products that
              combine clean design with practical functionality.
            </p>
            <p>
              My experience includes developing internal software solutions and RESTful APIs during internships at{" "}
              <span className="text-ink">ADNOC</span> and the{" "}
              <span className="text-ink">Ministry of Human Resources and Emiratisation</span> in the UAE.
            </p>
            <p>
              Outside development, I’m deeply inspired by Formula 1, fast-paced innovation, and futuristic interface
              design.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div className="label mb-6 flex items-center gap-3 text-ink-2">
            <span>Internships and certificates</span>
            <span className="h-px flex-1 bg-ink/10" />
            <span>0{SLIDES.length}</span>
          </div>
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </Reveal>
      </div>
    </section>
  );
}

export default Aboutmesection;
