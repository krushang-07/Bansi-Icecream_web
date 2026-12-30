import { Link } from "react-router-dom";
import InnerPage, { Reveal } from "../components/InnerPage";

const products = [
  [
    "Ice Cream Cups",
    "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=700",
  ],
  [
    "Ice Cream Cones",
    "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=700",
  ],
  [
    "Chocolate Treats",
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700",
  ],
  [
    "Frozen Delights",
    "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=700",
  ],
];

export default function Products() {
  return (
    <InnerPage
      eyebrow="Our products"
      title={
        <>
          Discover your <span>favourite flavour.</span>
        </>
      }
      description="Explore a collection of delicious frozen treats from Bansi Ice Cream."
      image={products[0][1]}
    >
      <section className="pg-section">
        <div className="pg-grid">
          {products.map(([name, image], i) => (
            <Reveal key={name} delay={i * 0.1}>
              <div className="pg-card">
                <div className="pg-card-img">
                  <img src={image} alt={name} />
                </div>
                <h3>{name}</h3>
                <Link to="/contact" className="pg-btn">
                  Enquire now
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </InnerPage>
  );
}
