import { Grid } from "@astryxdesign/core/Grid";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Tooltip } from "@astryxdesign/core/Tooltip";
import SectionFrame from "./SectionFrame";
import profileBanner from "../assets/profileedited.png";

function Hero() {
  return (
    <SectionFrame id="home">
      <VStack paddingBlock={6}>
      <Grid columns={{ minWidth: 320, max: 2 }} gap={8} align="center">
        <VStack gap={6} vAlign="center">
          <VStack gap={3}>
            <Text type="label" color="secondary">
              Full-stack developer
            </Text>
            <Heading level={1} type="display-1">
              Mohammed Aariz
            </Heading>
            <Text type="large" color="secondary">
              Full-stack developer and Formula 1 enthusiast.
            </Text>
            <Text color="secondary">
              I build modern, interactive, performance-driven digital experiences, from real-time chat to finance
              tracking and news.
            </Text>
          </VStack>
          <HStack gap={3}>
            <Button label="View work" variant="primary" size="lg" href="#work" />
            <Button label="Contact" variant="ghost" size="lg" href="#contact" />
          </HStack>
        </VStack>

        <VStack hAlign="center">
          <VStack maxWidth={380} width="100%">
            <Tooltip content="Hi" placement="above">
              <AspectRatio ratio={1} shape="ellipse" className="bg-(--color-background-muted)">
                {/* Cropped to the head and shoulders, inside the photo's own ring. */}
                <img
                  src={profileBanner}
                  alt="Portrait of Mohammed Aariz"
                  className="absolute -top-[10%] -left-[46%] w-[150%] max-w-none mix-blend-multiply dark:mix-blend-normal"
                />
              </AspectRatio>
            </Tooltip>
          </VStack>
        </VStack>
      </Grid>
      </VStack>
    </SectionFrame>
  );
}

export default Hero;
