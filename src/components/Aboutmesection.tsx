import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/Stack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Card } from "@astryxdesign/core/Card";
import { Carousel } from "@astryxdesign/core/Carousel";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import SectionFrame from "./SectionFrame";
import adnoc from "../assets/adnocinternship.jpg";
import sharjah from "../assets/MHREinternship.png";
import reactBasics from "../assets/reactbasicscert.png";
import intro from "../assets/Introtofrontendcert.png";
import programming from "../assets/programmingwithjscert.png";

const SLIDES = [
  { src: adnoc, title: "ADNOC internship", kind: "Internship" },
  { src: sharjah, title: "Ministry of Human Resources and Emiratisation", kind: "Internship" },
  { src: reactBasics, title: "React Basics", kind: "Certificate" },
  { src: intro, title: "Introduction to Front-End Development", kind: "Certificate" },
  { src: programming, title: "Programming with JavaScript", kind: "Certificate" },
] as const;

function Aboutmesection() {
  return (
    <SectionFrame id="aboutme">
      <VStack gap={8}>
        <Grid columns={{ minWidth: 340, max: 2 }} gap={8} align="start">
          <VStack gap={4}>
            <Heading level={2}>About me</Heading>
            <Text type="large">
              I’m a full-stack developer focused on building modern, interactive, and performance-driven digital
              experiences.
            </Text>
          </VStack>

          <VStack gap={4}>
            <Text color="secondary">
              From real-time chat platforms to finance trackers and news applications, I enjoy creating products that
              combine clean design with practical functionality.
            </Text>
            <Text color="secondary">
              My experience includes developing internal software solutions and RESTful APIs during internships at
              ADNOC and the Ministry of Human Resources and Emiratisation in the UAE.
            </Text>
            <Text color="secondary">
              Outside development, I’m deeply inspired by Formula 1, fast-paced innovation, and futuristic interface
              design.
            </Text>
          </VStack>
        </Grid>

        <VStack gap={3}>
          <Heading level={3}>Internships and certificates</Heading>
          <Carousel label="Internships and certificates" gap={3} hasSnap hasLoop>
            {SLIDES.map((s) => (
              <Card key={s.title} variant="muted" width={320} height={340} padding={2}>
                <VStack gap={2}>
                  <AspectRatio ratio={4 / 3} fit="contain">
                    <img src={s.src} alt={s.title} loading="lazy" />
                  </AspectRatio>
                  <VStack gap={0}>
                    <Text type="supporting" color="secondary">
                      {s.kind}
                    </Text>
                    <Text weight="medium">{s.title}</Text>
                  </VStack>
                </VStack>
              </Card>
            ))}
          </Carousel>
        </VStack>
      </VStack>
    </SectionFrame>
  );
}

export default Aboutmesection;
