import portrait from "../assets/profileedited.png";
import { links } from "../data";

function Hero() {
  return (
    <section id="top" className="frame pb-20 pt-6 md:pb-28 md:pt-10">
      <div className="hero">
        <h1 className="hero-name">
          <span>Mohammed</span>
          <span>Aariz</span>
        </h1>

        <div className="hero-portrait-wrap mt-6 w-3/5 max-w-[23rem] justify-self-end md:mt-0 md:w-full">
          <img
            src={portrait}
            alt="Portrait of Mohammed Aariz"
            className="hero-portrait block w-full"
            width={790}
            height={985}
          />
        </div>

        <div className="hero-intro mt-8 max-w-xl md:mt-10">
          <p className="font-text text-2xl leading-snug sm:text-[1.75rem]">
            Full-stack developer and Formula 1 fan, based in the UAE. I build real-time, data-heavy
            apps. Human, not AI.
          </p>
          <p className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="button button-solid">
              See my work
            </a>
            <a href={links.resume} download className="button button-outline">
              Download résumé
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
