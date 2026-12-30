import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import "./BannerRows.css";

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=600`;

// Replace the pictures with your own, e.g. image: "/banners/cups.jpg"
const cups = {
  name: "Cups",
  color: "red",
  image: photo("1488900128323-21503983a07e"),
};
const cones = {
  name: "Cones",
  color: "black",
  image: photo("1560008581-09826d1de69e"),
};
const choco = {
  name: "Chocolate",
  color: "white",
  image: photo("1563805042-7684c019e1cb"),
};
const frozen = {
  name: "Frozen",
  color: "red",
  image: photo("1501446529957-6226bd447c46"),
};
const brand = (color) => ({ color, brand: true });

const sticks = {
  name: "Stick Bars",
  color: "black",
  image: photo("1563805042-7684c019e1cb"),
};
const sundae = {
  name: "Sundaes",
  color: "white",
  image: photo("1497034825429-c343d7c6a68f"),
};
const kulfi = {
  name: "Kulfi",
  color: "red",
  image: photo("1501446529957-6226bd447c46"),
};
const shake = {
  name: "Shakes",
  color: "black",
  image: photo("1488900128323-21503983a07e"),
};
const family = {
  name: "Family Packs",
  color: "white",
  image: photo("1560008581-09826d1de69e"),
};
const candy = {
  name: "Candy",
  color: "red",
  image: photo("1497034825429-c343d7c6a68f"),
};

const top = [
  cups,
  cones,
  brand("white"),
  sticks,
  sundae,
  kulfi,
  brand("white"),
  choco,
  shake,
  frozen,
  brand("white"),
  family,
  candy,
  cups,
];
const bottom = [
  brand("white"),
  family,
  shake,
  kulfi,
  brand("white"),
  candy,
  sundae,
  sticks,
  brand("white"),
  frozen,
  choco,
  cones,
  cups,
  shake,
];

function Row({ items, reverse }) {
  return (
    <div className={reverse ? "br-row br-reverse" : "br-row"}>
      <div className="br-track">
        {[0, 1].map((copy) =>
          items.map((item, i) => (
            <Link
              to="/products"
              key={`${copy}-${i}`}
              className={`br-flag br-${item.color}`}
              aria-hidden={copy === 1}
              tabIndex={copy === 1 || item.brand ? -1 : 0}
            >
              {item.brand ? (
                <img className="br-logo" src={logo} alt="" />
              ) : (
                <>
                  <b>{item.name}</b>
                  <img src={item.image} alt="" />
                </>
              )}
            </Link>
          )),
        )}
      </div>
    </div>
  );
}

export default function BannerRows() {
  return (
    <section className="br" aria-label="Our range">
      <Row items={top} />
      <Row items={bottom} reverse />
    </section>
  );
}
