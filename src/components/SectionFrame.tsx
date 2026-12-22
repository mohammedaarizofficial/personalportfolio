import type { ReactNode } from "react";
import { Section } from "@astryxdesign/core/Section";
import { Layout, LayoutContent } from "@astryxdesign/core/Layout";

interface SectionFrameProps {
  id: string;
  variant?: "section" | "transparent" | "muted";
  children: ReactNode;
}

/** One full-width band of the page, content centred at a fixed reading width. */
function SectionFrame({ id, variant = "transparent", children }: SectionFrameProps) {
  return (
    <Section id={id} variant={variant} padding={0}>
      <Layout height="auto" contentWidth={1200} content={<LayoutContent padding={6}>{children}</LayoutContent>} />
    </Section>
  );
}

export default SectionFrame;
