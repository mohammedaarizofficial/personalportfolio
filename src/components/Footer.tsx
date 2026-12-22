import type { ComponentType, SVGProps } from "react";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Icon } from "@astryxdesign/core/Icon";
import { Mail, ArrowUpRight } from "lucide-react";
import SectionFrame from "./SectionFrame";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./Icons";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const LINKS: { name: string; href: string; icon: IconType; handle: string; external?: boolean }[] = [
  { name: "Email", href: "mailto:mohd.aariz.official@gmail.com", icon: Mail as IconType, handle: "mohd.aariz.official@gmail.com" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mohammedaariz/", icon: LinkedinIcon, handle: "in/mohammedaariz", external: true },
  { name: "GitHub", href: "https://github.com/mohammedaarizofficial", icon: GithubIcon, handle: "mohammedaarizofficial", external: true },
  { name: "Instagram", href: "https://www.instagram.com/mohd.aarizzz/?hl=en", icon: InstagramIcon, handle: "@mohd.aarizzz", external: true },
];

function Footer() {
  return (
    <SectionFrame id="contact">
      <VStack gap={6}>
        <Heading level={2}>Contact me</Heading>

        <VStack gap={0}>
          <Divider />
          {LINKS.map((l) => (
            <VStack key={l.name} gap={0}>
              <ClickableCard
                label={l.name}
                href={l.href}
                variant="transparent"
                padding={4}
                {...(l.external ? { target: "_blank" } : {})}
              >
                <HStack hAlign="between" vAlign="center" gap={4}>
                  <HStack gap={4} vAlign="center">
                    <Icon icon={l.icon} color="secondary" />
                    <Text type="large" weight="medium">
                      {l.name}
                    </Text>
                  </HStack>
                  <HStack gap={3} vAlign="center">
                    <Text color="secondary">{l.handle}</Text>
                    <Icon icon={ArrowUpRight} color="secondary" />
                  </HStack>
                </HStack>
              </ClickableCard>
              <Divider />
            </VStack>
          ))}
        </VStack>

        <HStack hAlign="between" gap={3}>
          <Text type="supporting" color="secondary">
            © {new Date().getFullYear()} Mohammed Aariz
          </Text>
          <Link href="#home">Back to top</Link>
        </HStack>
      </VStack>
    </SectionFrame>
  );
}

export default Footer;
