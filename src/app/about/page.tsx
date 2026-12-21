import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { Faq } from "@/features/marketing/faq";
import { Stories } from "@/features/marketing/stories";

export const metadata = { title: "About us", description: "Learn about Kotish Biotech’s mission, quality assurance and two product ranges." };

export default function AboutPage() {
  return (
    <>
      <section className="wrap about">
        <SectionHeading eyebrow="About our company" title="Caring Beyond Drugs"
          description="Kotish Biotech is a multispecialty healthcare company offering a broad range of pharmaceuticals and cosmetics." />
        <Image className="banner" src="/assets/lab.png" width={1774} height={887} sizes="92vw"
          alt="A scientist examining a vial in a laboratory" />
        <div className="abouttext">
          <Eyebrow>Established in 2018</Eyebrow>
          <div>
            <h2>Our mission is to make safe, affordable healthcare available to more people.</h2>
            <p>Since 2018, we’ve worked to make medicines more accessible across regions. We adapt our packaging and delivery to local needs so we can reach people who have had limited access to healthcare.</p>
            <h3>Quality assurance</h3>
            <p>Our quality assurance department checks our products against quality standards and international guidelines. Our customer service team helps people identify the right pack and check availability.</p>
            <h3>Two product ranges</h3>
            <p>Kotish Biotech offers tablets, capsules, sachets, injections, solutions and drops. Ayutics Derma brings together skin care, everyday hygiene and nutrition.</p>
            <Link className="btn" href="/shop/">Explore products <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>
      <Stories />
      <Faq />
    </>
  );
}
