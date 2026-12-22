import { useState } from "react";
import { links, projects } from "../data";

function Worksection() {
  const [active, setActive] = useState(0);

  return (
    <section id="work" className="frame py-20 md:py-28">
      <h2 className="section-title">Work</h2>
      <p className="mt-4 max-w-md font-text text-xl text-ash">
        Three apps I built end to end. Each one is live, so open it and try it.
      </p>

      <div className="mt-12 gap-14 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ul>
          {projects.map((project, index) => (
            <li
              key={project.title}
              className="border-t border-line py-8 first:border-t-0 first:pt-0 lg:py-10 lg:first:pt-2"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <h3
                className={`text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-none transition-colors duration-300 [font-variation-settings:'wdth'_120] ${
                  active === index ? "lg:text-tarmac" : "lg:text-ash-soft"
                }`}
              >
                <a href={project.href} target="_blank" rel="noreferrer" className="hover:text-flag">
                  {project.title}
                </a>
              </h3>
              <p className="mt-4 max-w-md font-text text-xl leading-relaxed">{project.description}</p>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="link mt-5 inline-block"
                aria-label={`Open ${project.title} live site`}
              >
                Open live site
              </a>
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="mt-6 block aspect-video w-full rounded-md border border-line object-cover object-top lg:hidden"
              />
            </li>
          ))}
        </ul>

        <div className="relative hidden self-start lg:sticky lg:top-8 lg:block">
          <div className="relative aspect-video overflow-hidden rounded-md border border-line bg-tarmac">
            {projects.map((project, index) => (
              <img
                key={project.title}
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                aria-hidden={active !== index}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-12 font-text text-xl text-ash">
        More projects are on my{" "}
        <a href={links.github} target="_blank" rel="noreferrer" className="link text-tarmac">
          GitHub
        </a>
        .
      </p>
    </section>
  );
}

export default Worksection;
