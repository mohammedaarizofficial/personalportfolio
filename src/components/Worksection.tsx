import { Grid } from "@astryxdesign/core/Grid";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Icon } from "@astryxdesign/core/Icon";
import { ArrowUpRight } from "lucide-react";
import SectionFrame from "./SectionFrame";
import theDaily from "../assets/Thedaily.webp";
import financeTracker from "../assets/FinanceTracker.png";
import aperture from "../assets/Aperture.webp";

const PROJECTS = [
  { image: theDaily, title: "The Daily.", description: "Everyday news app", link: "https://newsapp-three-zeta.vercel.app/" },
  { image: financeTracker, title: "FinanceTracker", description: "Track money daily", link: "https://financetracker-wine.vercel.app/" },
  { image: aperture, title: "Aperture", description: "Real-time chat app", link: "https://chattoday-theta.vercel.app/" },
];

function Worksection() {
  return (
    <SectionFrame id="work" variant="muted">
      <VStack gap={6}>
        <Heading level={2}>Work</Heading>

        <Grid columns={{ minWidth: 300, max: 3 }} gap={5}>
          {PROJECTS.map((p) => (
            <ClickableCard key={p.title} label={`${p.title}, opens in a new tab`} href={p.link} target="_blank" padding={3}>
              <VStack gap={3}>
                <AspectRatio ratio={16 / 10} fit="cover">
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="object-top" />
                </AspectRatio>
                <HStack hAlign="between" vAlign="center" gap={3}>
                  <VStack gap={0.5}>
                    <Heading level={3}>{p.title}</Heading>
                    <Text color="secondary">{p.description}</Text>
                  </VStack>
                  <Icon icon={ArrowUpRight} color="secondary" />
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>

        <Divider />
        <Text color="secondary">
          There are many other projects, but these focus on the stack I work with and were built end to end by me. Find
          more on my{" "}
          <Link href="https://github.com/mohammedaarizofficial" isExternalLink>
            GitHub profile
          </Link>
          .
        </Text>
      </VStack>
    </SectionFrame>
  );
}

export default Worksection;
