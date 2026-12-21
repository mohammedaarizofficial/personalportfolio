import Button from "./Button";
import portrait from "../assets/portrait.webp";
import resume from "../../public/MohammedAarizResumeCommon.pdf";

const FACTS = [
    { value: "03", label: "Projects built end to end" },
    { value: "02", label: "Internships in the UAE" },
    { value: "03", label: "Certificates" },
];

function Hero() {
    return (
        <section id="home" className="pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-24">
            <div className="wrap">
                <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                    <div className="flex flex-col">
                        <p className="rise font-mono text-xs text-ink-3">Mohammed Aariz, full-stack developer</p>
                        <h1
                            className="rise mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[56px] lg:text-[64px]"
                            style={{ animationDelay: "60ms" }}
                        >
                            I build web apps from database to interface
                        </h1>
                        <p
                            className="rise mt-6 max-w-xl text-lg leading-7 text-ink-2"
                            style={{ animationDelay: "120ms" }}
                        >
                            A news app, a finance tracker and a real-time chat app, each built end to end. I follow
                            Formula 1 in my spare time. Human, not AI.
                        </p>
                        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
                            <Button href="#work">View work</Button>
                            <Button variant="secondary" href={resume} download>
                                Download resume
                            </Button>
                        </div>
                    </div>

                    <div
                        className="rise relative mx-auto aspect-[610/725] w-full max-w-md overflow-hidden rounded-[20px] bg-raised lg:max-w-none"
                        style={{ animationDelay: "120ms" }}
                    >
                        <img
                            src={portrait}
                            alt="Mohammed Aariz"
                            className="absolute bottom-0 right-0 h-[94%] w-auto"
                        />
                    </div>
                </div>

                <dl className="mt-16 grid grid-cols-3 border-y border-line sm:mt-24">
                    {FACTS.map((fact, i) => (
                        <div
                            key={fact.label}
                            className={`flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-4 ${
                                i > 0 ? "border-l border-line pl-4 sm:pl-8" : ""
                            }`}
                        >
                            <dt className="order-2 text-[13px] leading-5 text-ink-2">{fact.label}</dt>
                            <dd className="order-1 font-mono text-2xl font-medium tabular-nums sm:text-[28px]">
                                {fact.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export default Hero;
