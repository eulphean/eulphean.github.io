import { useState } from "react";
import { HolographicCard, Pill, Switch } from "@amay/design-system";
import samsara from "../assets/works/samsara/cover.jpg";
import shadows from "../assets/works/shadowsoftime/cover.jpg";
import timegrapher from "../assets/works/timegrapher/cover.jpg";
import tug from "../assets/works/tug/cover.jpg";
import { CardGrid, CardTile } from "./CardGrid";

type Product = {
  id: string;
  cat: "print" | "object";
  work?: { title: string; href: string };
  title: string;
  kind: string;
  price: string;
  edition: string;
  image?: string;
  sold?: boolean;
  description: string;
  spec: [string, string][];
};

// Editions from reference/Site-10-Handoff.dc.html. Work titles are real; prices, editions and specs are placeholders.
const products: Product[] = [
  { id: "s1", cat: "print", work: { title: "Saṃsāra", href: "/works/samsara" }, title: "Saṃsāra", kind: "Archival print", price: "$[Price]", edition: "Edition of [N] · [n] left", image: samsara.src, description: "[One or two lines on the image: which moment of the work it comes from.]", spec: [["Size", "[W × H in]"], ["Paper", "[Paper, weight]"], ["Signed", "[Signed and numbered, front or back]"], ["Ships", "[Ships from, time to ship]"]] },
  { id: "s2", cat: "print", work: { title: "Shadows of Time", href: "/works/shadowsoftime" }, title: "Shadows of Time", kind: "Archival print", price: "$[Price]", edition: "Edition of [N] · [n] left", image: shadows.src, description: "[One or two lines on the image.]", spec: [["Size", "[W × H in]"], ["Paper", "[Paper, weight]"], ["Signed", "[Signed and numbered]"], ["Ships", "[Ships from, time to ship]"]] },
  { id: "s3", cat: "object", work: { title: "Timegrapher", href: "/works/timegrapher" }, title: "Timegrapher", kind: "[Small object or multiple]", price: "$[Price]", edition: "Edition of [N] · Sold out", image: timegrapher.src, sold: true, description: "[What the object is, how it relates to the sculpture.]", spec: [["Size", "[Dimensions]"], ["Material", "[Material]"], ["Signed", "[Signed and numbered]"], ["Ships", "[Ships from, time to ship]"]] },
  { id: "s4", cat: "print", work: { title: "The Tug", href: "/works/tug" }, title: "The Tug", kind: "Archival print", price: "$[Price]", edition: "Edition of [N] · [n] left", image: tug.src, description: "[One or two lines on the image.]", spec: [["Size", "[W × H in]"], ["Paper", "[Paper, weight]"], ["Signed", "[Signed and numbered]"], ["Ships", "[Ships from, time to ship]"]] },
  { id: "s5", cat: "object", title: "[Artist book title]", kind: "Artist book", price: "$[Price]", edition: "[Print run] copies", description: "[What the book collects: works, essays, process.]", spec: [["Pages", "[Page count]"], ["Format", "[Size, binding]"], ["Signed", "[Signed copies: yes / no]"], ["Ships", "[Ships from, time to ship]"]] },
  { id: "s6", cat: "print", title: "[Print title]", kind: "Archival print", price: "$[Price]", edition: "Edition of [N] · [n] left", description: "[One or two lines on the image.]", spec: [["Size", "[W × H in]"], ["Paper", "[Paper, weight]"], ["Signed", "[Signed and numbered]"], ["Ships", "[Ships from, time to ship]"]] },
];

const tabs = [
  { id: "all", label: "All" },
  { id: "print", label: "Prints" },
  { id: "object", label: "Objects & books" },
];

export function ShopView() {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState(false);
  const visible = filter === "all" ? products : products.filter((product) => product.cat === filter);
  const product = products.find((item) => item.id === openId);

  function open(id: string | null) {
    setOpenId(id);
    setToast(false);
    window.scrollTo({ top: 0 });
  }

  if (product) {
    return (
      <div className="pd" key={product.id}>
        <button type="button" className="le-back pd-back" onClick={() => open(null)}>← All editions</button>
        <div>
          <div className="pd-img">
            {product.image ? <img src={product.image} alt={product.title} /> : <span className="ph">[Product photo]</span>}
          </div>
          <div className="pd-thumbs" aria-hidden="true"><span>[Detail]</span><span>[Signature]</span><span>[Framed]</span></div>
        </div>
        <div className="pd-info">
          <span className="pg-kick" style={{ margin: 0 }}>{product.kind}</span>
          <h1 className="pd-t">{product.title}</h1>
          <div className="pd-price"><span>{product.price}</span><span className="pd-ed">{product.edition}</span></div>
          <p className="pd-p">{product.description}</p>
          <dl className="pd-spec">
            {product.spec.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
          </dl>
          {product.sold
            ? <span className="pd-buy off" role="status">Sold out</span>
            : <button type="button" className="pd-buy" onClick={() => setToast(true)}>Buy · {product.price} ↗</button>}
          {toast ? <p className="pd-toast" role="status">In the real site this opens the Stripe checkout page for this edition, in a new tab.</p> : null}
          <span className="pd-small">
            {product.sold ? "This edition is complete. Join the newsletter to hear about the next one." : "Secure checkout by Stripe · Shipping and tax at checkout"}
          </span>
          {product.work ? <div className="pd-work"><Pill href={product.work.href}>About the work: {product.work.title} →</Pill></div> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="sh">
      <header className="pg-head ab-rise" style={{ animationDelay: ".6s" }}>
        <div>
          <span className="pg-kick">Editions, prints and books</span>
          <h1 className="pg-title">Shop</h1>
        </div>
        <Switch
          label="Filter the shop"
          value={filter}
          onChange={setFilter}
          options={tabs.map((tab) => ({
            value: tab.id,
            label: tab.label,
            count: String(tab.id === "all" ? products.length : products.filter((item) => item.cat === tab.id).length),
          }))}
        />
      </header>
      <p className="sh-note ab-rise" style={{ animationDelay: ".66s" }}>Signed, numbered editions made alongside the works. Checkout is handled securely by Stripe; each edition closes when it sells out.</p>
      <CardGrid key={filter}>
        {visible.map((item, i) => (
          <CardTile key={item.id} delay={`${(0.7 + Math.min(i, 8) * 0.07).toFixed(2)}s`}>
            <HolographicCard
              title={item.title}
              lines={[item.kind, item.edition]}
              price={item.price}
              image={item.image}
              imageAlt={item.title}
              placeholder="[Product photo]"
              status={item.sold ? "sold" : "available"}
              onOpen={() => open(item.id)}
            />
          </CardTile>
        ))}
      </CardGrid>
    </div>
  );
}
