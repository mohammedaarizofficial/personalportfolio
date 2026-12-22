import Button from "./Button";
import profileBanner from "../assets/profileedited.png";

function Hero() {
    return (
        <section id="home" className="flex min-h-[calc(100svh-72px)] flex-col pb-[var(--space-2xl)] pt-[var(--space-lg)]">
            <div className="container flex flex-1 flex-col gap-[var(--space-xl)]">
                {/* The field: a blueprint well holding the portrait, cropped inside the photo's own ring */}
                <div className="well blueprint relative min-h-[16rem] flex-1">
                    <div
                        data-slot="portrait"
                        data-alt="Portrait of Mohammed Aariz"
                        className="absolute inset-y-[var(--space-lg)] left-1/2 aspect-square -translate-x-1/2 rounded-pill"
                    >
                        <img
                            src={profileBanner}
                            alt="Portrait of Mohammed Aariz"
                            fetchPriority="high"
                            className="!absolute !inset-auto !left-[-46%] !top-[-10%] !h-auto !w-[150%] !max-w-none"
                        />
                    </div>
                </div>

                {/* The ledge: the head rests at the base */}
                <div className="grid grid-cols-1 items-end gap-[var(--space-xl)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[var(--gap-columns)]">
                    <h1 className="max-w-[24ch] text-[length:var(--text-display)]">
                        mohammed aariz <span className="verb">builds</span> <span className="whitespace-nowrap">full-stack</span> products
                    </h1>
                    <div className="flex flex-col gap-[var(--space-lg)]">
                        <p className="lead text-ink-2">Full-stack developer and F1 enthusiast.</p>
                        <div className="flex flex-wrap gap-3">
                            <Button variant="primary" content="view work" href="#work" />
                            <Button variant="secondary" content="contact" href="#contact" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
