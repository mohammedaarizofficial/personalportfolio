import theDaily from "../assets/Thedaily.webp";
import financeTracker from "../assets/FinanceTracker.png";
import aperture from "../assets/Aperture.webp";
import Projectcard from "./Projectcard";
import SectionHeading from "./SectionHeading";

const PROJECTS = [
    {
        image: theDaily,
        title: "The Daily",
        description: "Everyday news app",
        link: "https://newsapp-three-zeta.vercel.app/",
    },
    {
        image: financeTracker,
        title: "FinanceTracker",
        description: "Daily money tracker",
        link: "https://financetracker-wine.vercel.app/",
    },
    {
        image: aperture,
        title: "Aperture",
        description: "Real-time chat app",
        link: "https://chattoday-theta.vercel.app/",
    },
];

function Worksection() {
    return (
        <section id="work" className="border-t border-line py-16 sm:py-24">
            <div className="wrap">
                <SectionHeading index="01" title="Work" />
                <p className="mt-3 max-w-xl text-base leading-6 text-ink-2">
                    Three projects on the stack I work in, each built end to end.
                </p>

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {PROJECTS.map((project) => (
                        <Projectcard key={project.title} {...project} />
                    ))}
                </div>

                <p className="mt-10 text-sm leading-5 text-ink-2">
                    More projects are on my{" "}
                    <a
                        href="https://github.com/mohammedaarizofficial"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline underline-offset-4 transition-colors duration-150 ease-out-soft hover:text-accent-hover"
                    >
                        GitHub profile
                    </a>
                </p>
            </div>
        </section>
    );
}

export default Worksection;
