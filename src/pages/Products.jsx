import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import InnerPage, { Reveal } from "../components/InnerPage";
import "./Products.css";

const imageSets = {
  candy: [
    "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600",
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=600",
  ],
  cups: [
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600",
    "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600",
    "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600",
  ],
  cones: [
    "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600",
    "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=600",
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
  ],
  party: [
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600",
    "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600",
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
  ],
};

// All products from Bansi Ice Cream catalogue
const categories = [
  {
    name: "Small Candies",
    type: "Candy",
    imageType: "candy",
    products: [
      ["Kacha Mango", "45 ml", 5],
      ["Juicy Orange", "45 ml", 5],
      ["Kala Khatta", "45 ml", 5],
      ["Mini Chocobar", "35 ml", 5],
      ["Mini Chopati", "35 ml", 5],
    ],
  },
  {
    name: "Candies",
    type: "Candy",
    imageType: "candy",
    products: [
      ["Mawa Malai", "45 ml", 10],
      ["Mango Dolly", "45 ml", 10],
      ["Classic Chocobar", "45 ml", 10],
      ["Raspberry Dolly", "50 ml", 10],
      ["Royal Rajwadi", "50 ml", 10],
    ],
  },
  {
    name: "Special Candies",
    type: "Candy",
    imageType: "candy",
    products: [
      ["Premium Mawa Malai", "60 ml", 20],
      ["Fostick", "60 ml", 25],
      ["Pista Malai", "60 ml", 25],
      ["Coffee Bar", "60 ml", 30],
      ["Red Velvet", "60 ml", 30],
      ["Mango", "60 ml", 40],
      ["Jamun", "60 ml", 40],
      ["Rajbhog", "60 ml", 60],
    ],
  },
  {
    name: "Novelties",
    type: "Candy",
    imageType: "candy",
    products: [
      ["Ripple Sundae", "80 ml", 10],
      ["Rajwadi Matka", "100 ml", 20],
      ["Ice Cream Sandwich", "100 ml", 30],
      ["Slice Cassata", "100 ml", 30],
      ["Triple Sundae", "150 ml", 40],
    ],
  },
  {
    name: "Cups",
    type: "Cups",
    imageType: "cups",
    products: [
      ["Vanilla", "35 ml", 5],
      ["Strawberry", "55 ml", 10],
      ["Mango", "55 ml", 10],
      ["Vanilla", "55 ml", 10],
      ["Tutti Frutti", "55 ml", 10],
    ],
  },
  {
    name: "Rich Variety",
    type: "Cups",
    imageType: "cups",
    products: [
      ["American Nuts", "80 ml", 20],
      ["Rajbhog", "80 ml", 20],
      ["Kesar Pista", "80 ml", 20],
      ["Mawa Malai", "80 ml", 20],
    ],
  },
  {
    name: "Premium Cups",
    type: "Cups",
    imageType: "cups",
    products: [
      ["Vanilla", "120 ml", 20],
      ["Mango", "120 ml", 20],
      ["Afghan Mewa", "120 ml", 25],
      ["Mawa Malai", "120 ml", 25],
      ["Kaju Katri", "120 ml", 30],
      ["Choco Chips", "120 ml", 30],
      ["Golden Pearl", "120 ml", 30],
    ],
  },
  {
    name: "Cone Point",
    type: "Cones",
    imageType: "cones",
    products: [
      ["Choco Vanilla", "80 ml", 10],
      ["Butterscotch", "80 ml", 10],
      ["Chocolate", "80 ml", 10],
    ],
  },
  {
    name: "Chillo Cones",
    type: "Cones",
    imageType: "cones",
    products: [
      ["Choco Vanilla", "110 ml", 15],
      ["Butterscotch", "110 ml", 15],
      ["Chocolate", "110 ml", 20],
      ["Strawberry", "110 ml", 20],
      ["Kesar Pista", "110 ml", 25],
      ["Choco Brownie", "110 ml", 30],
      ["American Nuts", "110 ml", 30],
    ],
  },
  {
    name: "Couple Packs",
    type: "Party Packs",
    imageType: "party",
    products: [
      ["Vanilla", "180 ml", 25],
      ["Kaju Draksh", "180 ml", 35],
      ["Rajbhog", "180 ml", 40],
      ["American Dry Fruits", "180 ml", 50],
    ],
  },
  {
    name: "Combo Packs",
    type: "Party Packs",
    imageType: "party",
    products: [
      ["Vanilla", "700 + 700 ml", 200],
      ["Butterscotch", "700 + 700 ml", 220],
      ["Kaju Draksh", "700 + 700 ml", 220],
      ["Rajbhog", "700 + 700 ml", 260],
      ["Kesar Pista", "700 + 700 ml", 260],
      ["American Dry Fruits", "700 + 700 ml", 260],
      ["Mawa Badam", "700 + 700 ml", 260],
      ["Choco Chips", "700 + 700 ml", 260],
    ],
  },
  {
    name: "Bulk Packs",
    type: "Party Packs",
    imageType: "party",
    products: [
      ["Vanilla", "5 L", 510],
      ["Premium Vanilla", "5 L", 510],
      ["Choco Chips", "5 L", 510],
      ["Strawberry", "5 L", 510],
      ["Kaju Draksh", "5 L", 600],
      ["Mawa Malai", "5 L", 800],
      ["American Dry Fruits", "5 L", 800],
      ["Rajbhog", "5 L", 800],
      ["Winter Cream", "5 L", 800],
      ["Choco Brownie", "5 L", 800],
      ["Cookies 'n' Cream", "5 L", 800],
      ["Vinter Gulab", "5 L", 1000],
      ["Afghan Mewa", "5 L", 1000],
      ["Kaju Katri", "5 L", 1200],
      ["Tender Coconut", "5 L", 1200],
      ["Sitafal", "5 L", 1200],
    ],
  },
];

const sectionNames = ["All", "Candy", "Cups", "Cones", "Party Packs"];

function ProductCard({ product, categoryName, image, index }) {
  const [name, size, price] = product;

  return (
    <Reveal delay={(index % 4) * 0.05}>
      <article className="bansi-product-card">
        <div className="bansi-product-image">
          <img src={image} alt={`${name} ice cream`} loading="lazy" />
          <div className="bansi-image-overlay" />
          <span className="bansi-product-size">{size}</span>
        </div>

        <div className="bansi-product-info">
          <span className="bansi-product-tag">{categoryName}</span>
          <h3>{name}</h3>

          <div className="bansi-product-bottom">
            <div className="bansi-price">
              <span className="bansi-currency">₹</span>
              <strong>{price}</strong>
            </div>

            <Link
              to="/contact"
              className="bansi-enquire-btn"
              aria-label={`Enquire about ${name}`}
            >
              Enquire <span className="bansi-arrow">↗</span>
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Products() {
  const [activeSection, setActiveSection] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const sectionCounts = useMemo(() => {
    const counts = { All: 0 };
    categories.forEach((cat) => {
      counts.All += cat.products.length;
      counts[cat.type] = (counts[cat.type] || 0) + cat.products.length;
    });
    return counts;
  }, []);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return categories
      .filter((cat) => activeSection === "All" || cat.type === activeSection)
      .map((cat) => {
        if (!query) return cat;
        const matchedProducts = cat.products.filter(([name, size]) => {
          return (
            name.toLowerCase().includes(query) ||
            size.toLowerCase().includes(query) ||
            cat.name.toLowerCase().includes(query)
          );
        });
        return { ...cat, products: matchedProducts };
      })
      .filter((cat) => cat.products.length > 0);
  }, [activeSection, searchQuery]);

  const visibleCount = filteredCategories.reduce(
    (sum, cat) => sum + cat.products.length,
    0,
  );

  const handleReset = () => {
    setActiveSection("All");
    setSearchQuery("");
  };

  return (
    <InnerPage
      eyebrow="Our delicious collection"
      title={
        <>
          Every scoop has a <span>story.</span>
        </>
      }
      description="From refreshing candies to premium cups and family party packs, discover the delicious world of Bansi Ice Cream."
      image={imageSets.cups[0]}
    >
      <section className="bansi-catalogue">
        {/* Heading + Stats */}
        <div className="bansi-catalogue-heading">
          <div>
            <span className="bansi-small-label">MADE WITH LOVE</span>
            <h2>Explore Our Products</h2>
            <p>Happiness comes in every flavour. Find your favourite!</p>
          </div>

          <div className="bansi-product-count">
            <strong>{visibleCount}</strong>
            <span>
              {searchQuery || activeSection !== "All"
                ? "Matching Choices"
                : "Delicious Choices"}
            </span>
          </div>
        </div>

        {/* Sticky Controls: Filters + Search */}
        <div className="bansi-controls-bar">
          <div
            className="bansi-filter-wrapper"
            role="tablist"
            aria-label="Product categories"
          >
            {sectionNames.map((section) => (
              <button
                key={section}
                type="button"
                role="tab"
                aria-selected={activeSection === section}
                className={`bansi-filter-btn ${
                  activeSection === section ? "active" : ""
                }`}
                onClick={() => setActiveSection(section)}
              >
                <span>{section}</span>
                <span className="bansi-filter-count">
                  {sectionCounts[section]}
                </span>
              </button>
            ))}
          </div>

          <div className="bansi-search-box">
            <svg
              className="bansi-search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search flavour or size..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search ice cream products"
            />
            {searchQuery && (
              <button
                type="button"
                className="bansi-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Product Categories */}
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => {
            const images = imageSets[category.imageType];

            return (
              <section className="bansi-category-section" key={category.name}>
                <div className="bansi-category-heading">
                  <div>
                    <span className="bansi-category-eyebrow">
                      {category.type}
                    </span>
                    <h2>{category.name}</h2>
                  </div>
                  <span className="bansi-category-total">
                    {category.products.length}{" "}
                    {category.products.length === 1 ? "Product" : "Products"}
                  </span>
                </div>

                <div className="bansi-products-grid">
                  {category.products.map((product, index) => (
                    <ProductCard
                      key={`${category.name}-${product[0]}-${product[1]}-${index}`}
                      product={product}
                      categoryName={category.name}
                      image={images[index % images.length]}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="bansi-empty-state">
            <div className="bansi-empty-icon" aria-hidden="true">
              🍦
            </div>
            <h3>No flavours found</h3>
            <p>
              We couldn&apos;t find anything matching &ldquo;{searchQuery}
              &rdquo;. Try another flavour or browse all categories.
            </p>
            <button
              type="button"
              className="bansi-reset-btn"
              onClick={handleReset}
            >
              Show All Products
            </button>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="bansi-catalogue-banner">
          <div className="bansi-banner-content">
            <span>MAKE EVERY MOMENT SWEETER</span>
            <h2>Find your favourite Bansi flavour!</h2>
            <p>
              Planning a wedding, party, or retail order? Reach out to us for
              fresh bulk packs and custom enquiries.
            </p>
          </div>

          <Link to="/contact" className="bansi-banner-btn">
            Contact Us <span>↗</span>
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
