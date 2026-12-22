import logo from "../assets/logo.png";
import { links } from "../data";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  return (
    <header className="frame flex items-center justify-between py-5">
      <a href="#top" className="flex items-center gap-2" aria-label="Mohammed Aariz, back to top">
        <img src={logo} alt="" className="h-6 w-auto mix-blend-multiply" />
        <span className="text-xl font-bold [font-variation-settings:'wdth'_125]">Aariz</span>
      </a>
      <nav aria-label="Main" className="flex items-center gap-5 sm:gap-8">
        <ul className="flex items-center gap-5 text-base font-medium sm:gap-8">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition-colors hover:text-flag">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={links.resume}
          download
          className="button button-outline hidden !py-2.5 sm:inline-flex"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
