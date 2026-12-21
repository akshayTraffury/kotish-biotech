import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import { Eyebrow } from "@/components/ui/section-heading";
import { getProduct, productUrl, products } from "@/features/catalogue/catalogue";
import { ProductImage } from "@/features/catalogue/product-image";

const ribbon = [
  ["parafine-for-ultra-dry-skin", "ParaFine"], ["pearl-d3-forte-tablet", "Pearl D3 Forte"],
  ["hyloget-sachet", "HyloGet"], ["censiflora", "Censiflora"], ["ayuglow-facewash", "AyuGlow"],
  ["ligargen-forte", "Ligargen"], ["deeha-d3", "Deeha-D3"], ["lcl-max-tablets", "LCL Max"],
];

const featured = [
  ["pearl-d3-forte-tablet", "A tablet combining calcium, vitamins D3 and K2-7, magnesium and zinc."],
  ["hyloget-sachet", "Sugar-free sachets with collagen peptide, curcumin and sodium hyaluronate."],
  ["censiflora", "Bacillus clausii spores in a 5 ml oral suspension."],
];

const careGroups: { name: string; icon: IconName; description: string; items: string[][] }[] = [
  { name: "Tablets & capsules", icon: "pill", description: "Browse the Kotish tablet and capsule range by product name, composition or pack size.",
    items: [["pearl-d3-forte-tablet", "Pearl D3 Forte"], ["lcl-max-tablets", "LCL Max"], ["pantoget-40", "Pantoget 40"], ["raavit-it-capsules", "Raavit-IT"]] },
  { name: "Solutions & drops", icon: "drop", description: "Compare the packaging of our oral solutions, eye drops and suspensions.",
    items: [["lac-max-solution", "Lac Max"], ["hysofine-eye-drops", "HysoFine"], ["deeha-d3-drops", "Deeha-D3 Drops"], ["censiflora", "Censiflora"]] },
  { name: "Sachets & injections", icon: "steth", description: "Find the correct product format and contact the team to check availability.",
    items: [["hyloget-sachet", "HyloGet"], ["hylo-knee-injection", "Hylo Knee"]] },
  { name: "Ayutics Derma", icon: "sun", description: "Explore personal hygiene, skin care, mouthwash and nutrition products.",
    items: [["ayuglow-facewash", "AyuGlow Facewash"], ["v-inti-wash", "V Inti Wash"], ["parafine-for-ultra-dry-skin", "ParaFine"], ["clorish-mouthwash", "Clorish"]] },
];

export function ProductRibbon() {
  return (
    <section className="ribbon" aria-label="Featured products">
      <div>{ribbon.map(([slug, label]) => <Link key={slug} href={productUrl(slug)}><Icon name="pill" />{label}</Link>)}</div>
      <div aria-hidden="true" inert>{ribbon.map(([slug, label]) => <span key={slug}><Icon name="pill" />{label}</span>)}</div>
    </section>
  );
}

export function Portfolio() {
  return (
    <section className="vision">
      <div className="wrap">
        <h2><i className="dots" aria-hidden="true" />We believe everyone should have access to safe, affordable healthcare, wherever they live. That belief shapes the medicines we offer and how we reach people.</h2>
        <div className="meter">
          <div className="eyebrow">Our product portfolio</div>
          <div className="metermain">
            <strong>{products.length}</strong><h3>Products across<br />two ranges</h3>
            <div><p>From pharmaceuticals to daily personal care, explore both sides of Kotish Biotech.</p>
              <Link className="underline" href="/about/">About Kotish <Icon name="arrow" /></Link></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProducts() {
  return (
    <section className="wrap featured">
      <div className="title">
        <Eyebrow>Our products</Eyebrow>
        <h2>Medicines and<br />Personal Care</h2>
        <p>Select a product to check the pack and request an order.</p>
      </div>
      <div className="featuregrid">
        {featured.map(([slug, description], index) => {
          const product = getProduct(slug);
          if (!product) return null;
          return (
            <article key={slug}>
              <Link href={productUrl(slug)} className={`showcase sc${index}`} aria-label={`View ${product.name}`}>
                <ProductImage product={product} />
              </Link>
              <h3><Link href={productUrl(slug)}>{product.name}</Link></h3>
              <p>{description}</p>
            </article>
          );
        })}
      </div>
      <div className="center"><Link className="btn" href="/shop/">Shop all products <Icon name="arrow" /></Link></div>
    </section>
  );
}

export function ProductRanges() {
  return (
    <section className="wrap care">
      <div>
        <Eyebrow>Our range</Eyebrow>
        <h2>Different Ways to<br />Care, One Product<br />Portfolio</h2>
        <p>Explore the products in our Kotish Biotech and Ayutics Derma ranges.</p>
        <div className="orbital">
          <div className="dial" /><div className="glass"><Icon name="dna" /></div>
          {["Tablets", "Drops", "Capsules", "Skin care"].map(type => <Link key={type} href={`/shop/?type=${encodeURIComponent(type)}`}>{type}</Link>)}
        </div>
      </div>
      <div className="options">
        {careGroups.map(({ name, icon, description, items }, index) => (
          <details key={name} name="care-groups" open={index === 0}>
            <summary><i><Icon name={icon} /></i><h3>{name}</h3><Icon name="plus" /></summary>
            <p>{description}</p>
            <div className="tags">{items.map(([slug, label]) => <Link key={slug} href={productUrl(slug)}>{label}</Link>)}</div>
          </details>
        ))}
        <Link className="btn" href="/contact/?topic=quote">Request a quote <Icon name="arrow" /></Link>
      </div>
    </section>
  );
}
