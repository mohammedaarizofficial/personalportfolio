import { links } from "../data";

const SOCIAL = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Instagram", href: links.instagram },
];

function Footer() {
  return (
    <footer id="contact" className="on-dark bg-tarmac text-paper">
      <div className="frame py-20 md:py-28">
        <h2 className="section-title">Contact</h2>
        <p className="mt-6 max-w-md font-text text-xl text-ash-soft">
          Have a project or a role in mind? Email me and I’ll reply within a couple of days.
        </p>

        <a
          href={`mailto:${links.email}`}
          className="mt-10 block text-[clamp(1.2rem,4.4vw,3.75rem)] font-semibold leading-tight [overflow-wrap:anywhere] [font-variation-settings:'wdth'_110] hover:text-flag-soft"
        >
          {links.email}
        </a>

        <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {SOCIAL.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noreferrer" className="link">
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href={links.resume} download className="link">
              Résumé (PDF)
            </a>
          </li>
        </ul>

        <p className="mt-16 text-sm text-ash-soft">
          © {new Date().getFullYear()} Mohammed Aariz
        </p>
      </div>
    </footer>
  );
}

export default Footer;
