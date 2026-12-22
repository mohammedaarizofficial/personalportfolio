import adnoc from "../assets/adnocinternship.jpg";
import sharjah from "../assets/MHREinternship.png";
import reactBasics from "../assets/reactbasicscert.png";
import intro from "../assets/Introtofrontendcert.png";
import programming from "../assets/programmingwithjscert.png";
import EmblaCarousel from "./EmblaCarousel";
import type { Slide } from "./EmblaCarousel";
import type { EmblaOptionsType } from 'embla-carousel'

const OPTIONS: EmblaOptionsType = { loop: false, align: "start", dragFree: true }
const SLIDES: Slide[] = [
    { src: adnoc, title: "ADNOC internship", kind: "Internship" },
    { src: sharjah, title: "Ministry of Human Resources and Emiratisation", kind: "Internship" },
    { src: reactBasics, title: "React Basics", kind: "Certificate" },
    { src: intro, title: "Introduction to Front-End Development", kind: "Certificate" },
    { src: programming, title: "Programming with JavaScript", kind: "Certificate" },
];

function Aboutmesection() {
    return (
        <>
        <section id="aboutme" className="bg-paper-2 py-[var(--section-gap-s)]">
            <div className="container">
                <div className="flex flex-col gap-[var(--space-2xl)]">
                    <h2>about me</h2>
                    <p className="max-w-[26ch] font-display text-[length:var(--text-display-s)] leading-[1.02] tracking-[var(--tracking-display)] md:max-w-[30ch]">
                        I’m a full-stack developer focused on building modern, interactive, and performance-driven digital experiences.
                    </p>
                    <div className="grid grid-cols-1 gap-[var(--space-lg)] text-ink-2 md:grid-cols-3 md:gap-[var(--gap-columns)]">
                        <p>
                            From real-time chat platforms to finance trackers and news applications, I enjoy creating products that combine clean design with practical functionality.
                        </p>
                        <p>
                            My experience includes developing internal software solutions and RESTful APIs during internships at ADNOC and the Ministry of Human Resources and Emiratisation in the UAE.
                        </p>
                        <p>
                            Outside development, I’m deeply inspired by Formula 1, fast-paced innovation, and futuristic interface design.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section id="certificates" className="py-[var(--section-gap-s)]">
            <div className="container flex flex-col gap-[var(--space-2xl)]">
                <h2>internships and certificates</h2>
                <EmblaCarousel slides={SLIDES} options={OPTIONS} />
            </div>
        </section>
        </>
    );
}

export default Aboutmesection;
