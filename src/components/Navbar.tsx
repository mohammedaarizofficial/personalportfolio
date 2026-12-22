import { TopNav, TopNavHeading, TopNavItem } from "@astryxdesign/core/TopNav";
import { NAV_LINKS } from "./navLinks";
import logo from "../assets/logo.png";

function Navbar({ active }: { active: string }) {
  return (
    <TopNav
      label="Primary"
      heading={<TopNavHeading logo={<img src={logo} alt="" className="h-6 w-auto dark:invert" />} heading="AARIZ" headingHref="#home" />}
      centerContent={
        <>
          {NAV_LINKS.map((l) => (
            <TopNavItem key={l.id} label={l.label} href={l.href} isSelected={active === l.id} />
          ))}
        </>
      }
      endContent={<TopNavItem label="Resume" href="/MohammedAarizResumeCommon.pdf" download />}
    />
  );
}

export default Navbar;
