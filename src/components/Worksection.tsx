import theDaily from "../assets/Thedaily.webp";
import financeTracker from "../assets/FinanceTracker.png";
import aperture from "../assets/Aperture.webp";
import Projectcard from "./Projectcard";

const PROJECTS = [
    { image: theDaily, title: "The Daily.", description: "Everyday news app", link: "https://newsapp-three-zeta.vercel.app/" },
    { image: financeTracker, title: "FinanceTracker", description: "Track money daily", link: "https://financetracker-wine.vercel.app/" },
    { image: aperture, title: "Aperture", description: "Real-time chat app", link: "https://chattoday-theta.vercel.app/" },
];

function Worksection() {
    return (
        <section id="work" className="py-[var(--section-gap-s)]">
            <div className="container flex flex-col gap-[var(--space-2xl)]">
                <div className="grid items-end gap-[var(--space-lg)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[var(--gap-columns)]">
                    <h2>work</h2>
                    <p className="lead text-ink-2 lg:justify-self-end">
                        These projects focus on the stack I work on, and I built each of them end to end.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-[var(--gap-columns)] md:grid-cols-2 lg:grid-cols-3">
                    {PROJECTS.map((p) => (
                        <Projectcard key={p.title} {...p} />
                    ))}
                </div>

                <p className="max-w-[60ch] text-ink-2">
                    There are many other projects done by me. Head to my{" "}
                    <a href="https://github.com/mohammedaarizofficial" target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                        GitHub profile
                    </a>{" "}
                    to find more of them.
                </p>
            </div>
        </section>
    );
}

export default Worksection;
