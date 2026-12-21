import adnoc from "../assets/Adnocinternship.webp";
import sharjah from "../assets/MHREinternship.png";
import reactBasics from "../assets/reactbasicscert.png";
import intro from "../assets/Introtofrontendcert.png";
import programming from "../assets/programmingwithjscert.png";
import Certificates from "./Certificates";
import type { Certificate } from "./Certificates";
import SectionHeading from "./SectionHeading";

const CERTIFICATES: Certificate[] = [
    { image: adnoc, title: "ADNOC internship", kind: "Internship" },
    { image: sharjah, title: "Ministry of Human Resources and Emiratisation", kind: "Internship" },
    { image: reactBasics, title: "React Basics", kind: "Certificate" },
    { image: intro, title: "Introduction to Front-End", kind: "Certificate" },
    { image: programming, title: "Programming with JavaScript", kind: "Certificate" },
];

function Aboutmesection() {
    return (
        <section id="aboutme" className="border-t border-line py-16 sm:py-24">
            <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div>
                    <SectionHeading index="02" title="About me" />
                    <div className="mt-6 flex max-w-prose flex-col gap-4 text-base leading-7 text-ink-2">
                        <p>
                            I'm a full-stack developer. I build real-time chat platforms, finance trackers and news
                            apps, and I care about clean design that still does its job.
                        </p>
                        <p>
                            I've written internal software and RESTful APIs during internships at ADNOC and the
                            Ministry of Human Resources and Emiratisation in the UAE.
                        </p>
                        <p>
                            Away from the keyboard, I follow Formula 1, fast-moving engineering and futuristic
                            interface design.
                        </p>
                    </div>
                </div>

                <Certificates items={CERTIFICATES} />
            </div>
        </section>
    );
}

export default Aboutmesection;
