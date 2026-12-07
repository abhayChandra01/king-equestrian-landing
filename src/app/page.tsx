import { Hero } from "@/components/home/Hero";
import { Gaits } from "@/components/home/Gaits";
import { Experiences, Facilities, Guides, Herd, Intro, LadderSection, Marquee, Programmes, Questions, Reviews } from "@/components/home/Sections";
import { JsonLd, faqJsonLd } from "@/components/JsonLd";
import { FAQ } from "@/lib/data";

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <Hero />
      <Marquee />
      <Intro />
      <Gaits />
      <LadderSection />
      <Programmes />
      <Herd />
      <Experiences />
      <Facilities />
      <Reviews />
      <Guides />
      <Questions />
    </>
  );
}
