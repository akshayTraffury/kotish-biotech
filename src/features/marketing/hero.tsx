import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section-heading";

const links: { title: string; first: string; second: string; icon: IconName; href: string }[] = [
  { title: "Quality assurance", first: "Quality", second: "assurance", icon: "shield", href: "/about/" },
  { title: "Pharmaceuticals", first: "Pharmaceutical", second: "care", icon: "pill", href: "/kotish-biotech/" },
  { title: "Personal care", first: "Personal", second: "care", icon: "heart", href: "/ayutics-derma/" },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">Kotish</div>
      <Image className="doc" src="/assets/doctor.png" width={1122} height={1402}
        sizes="(max-width: 680px) 85vw, 42vw" fetchPriority="high" loading="eager"
        alt="Smiling healthcare professional in beige scrubs" />
      <div className="wrap hcontent">
        <Eyebrow>Multispecialty healthcare</Eyebrow>
        <h1>Caring Beyond<br />Drugs</h1>
        <p>Affordable medicines and personal care<br className="desk" /> from Kotish Biotech.</p>
        <Link className="btn" href="/shop/">Explore <Icon name="arrow" /></Link>
      </div>
      <nav className="rotor" aria-label="Explore Kotish">
        {links.map(link => (
          <Link key={link.href} href={link.href} aria-label={link.title}>
            <span><Icon name={link.icon} /></span><b>{link.first}<br />{link.second}</b>
          </Link>
        ))}
      </nav>
      <a className="scroll" href="#introducing">Scroll to explore <Icon name="down" /></a>
    </section>
  );
}
