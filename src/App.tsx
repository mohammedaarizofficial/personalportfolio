import { lazy, Suspense } from "react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { SideNavItem, SideNavSection } from "@astryxdesign/core/SideNav";
import Navbar from "./components/Navbar";
import { useActiveSection } from "./components/useActiveSection";
import Hero from "./components/Hero";
import { NAV_LINKS } from "./components/navLinks";

const Worksection = lazy(() => import("./components/Worksection"));
const Aboutmesection = lazy(() => import("./components/Aboutmesection"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  const active = useActiveSection();

  return (
    <AppShell
      height="auto"
      variant="surface"
      topNav={<Navbar active={active} />}
      mobileNav={{
        content: (
          <SideNavSection title="Menu">
            {NAV_LINKS.map((l) => (
              <SideNavItem key={l.id} label={l.label} href={l.href} isSelected={active === l.id} />
            ))}
            <SideNavItem label="Resume" href="/MohammedAarizResumeCommon.pdf" />
          </SideNavSection>
        ),
      }}
    >
      <Hero />
      <Suspense>
        <Worksection />
      </Suspense>
      <Suspense>
        <Aboutmesection />
      </Suspense>
      <Suspense>
        <Footer />
      </Suspense>
    </AppShell>
  );
}

export default App;
