import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { FiArrowUpRight, FiArrowRight, FiHeart } from "react-icons/fi";
import "./Home.css";
import SectionHeading from "../components/SectionHeading";
import FlavourWheel from "../components/FlavourWheel";
import InstagramFeed from "../components/InstagramFeed";
import BannerRows from "../components/BannerRows";

const img = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}`;

const products = [
  {
    name: "Ice Cream Cups",
    category: "Everyday happiness",
    image: img("1488900128323-21503983a07e"),
  },
  {
    name: "Ice Cream Cones",
    category: "A perfect crunch",
    image: img("1560008581-09826d1de69e"),
  },
  {
    name: "Chocolate Treats",
    category: "For chocolate lovers",
    image: img("1563805042-7684c019e1cb"),
  },
  {
    name: "Frozen Delights",
    category: "A world of flavours",
    image: img("1501446529957-6226bd447c46"),
  },
];

const sprinkles = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 41) % 100}%`,
  animationDelay: `${-(i * 0.7)}s`,
  animationDuration: `${7 + (i % 5)}s`,
}));

const pop = { type: "spring", stiffness: 120, damping: 12 };

// Headline words drop in one by one and bounce
function Bounce({ as = "h2", text }) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hide"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.09 }}
      aria-label={text}
    >
      {text.split(" ").map((word, i) => (
        <motion.span
          className="bh-word"
          key={i}
          aria-hidden="true"
          variants={{
            hide: { opacity: 0, y: 70, rotate: 10 },
            show: { opacity: 1, y: 0, rotate: 0 },
          }}
          transition={pop}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </Tag>
  );
}

function Button({ to, light, children }) {
  return (
    <motion.span
      className="bh-btn-wrap"
      whileHover={{ scale: 1.07, rotate: -2 }}
      whileTap={{ scale: 0.94 }}
    >
      <Link to={to} className={light ? "bh-btn bh-btn-light" : "bh-btn"}>
        {children} <FiArrowUpRight />
      </Link>
    </motion.span>
  );
}

function Marquee({ flip }) {
  return (
    <div
      className={flip ? "bh-marquee bh-flip" : "bh-marquee"}
      aria-hidden="true"
    >
      <div>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i}>
            Good flavours. Great memories. <FiHeart />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const hero = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const { scrollYProgress: heroScroll } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(heroScroll, [0, 1], [0, still ? 0 : 160]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bh">
        <motion.div className="bh-progress" style={{ scaleX: bar }} />

        <section className="bh-hero" ref={hero}>
          {sprinkles.map((style, i) => (
            <i className="bh-sprinkle" style={style} key={i} />
          ))}

          <div className="bh-hero-copy">
            <p className="bh-welcome">Welcome to Bansi Ice Cream</p>
            <Bounce as="h1" text="Happiness is just one scoop away." />
            {/* <p>
              Discover delightful flavours and make every little moment a
              celebration.
            </p> */}
            <div className="bh-actions">
              <Button to="/products" light>
                Explore our products
              </Button>
              <Button to="/about">Discover Bansi</Button>
            </div>
          </div>

          <motion.div className="bh-hero-art" style={{ y: drift }}>
            <motion.div
              className="bh-blob bh-tint"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={pop}
            >
              <img
                src={img("1563805042-7684c019e1cb", 1200)}
                alt="Delicious ice cream"
              />
            </motion.div>
            <div className="bh-sticker">
              <FiHeart />
              <span>Made for happy moments</span>
            </div>
          </motion.div>
          <div className="bh-drip" />
        </section>

        <FlavourWheel />

        <section className="bh-section bh-center">
          <SectionHeading>
            <Bounce text="A little sweetness makes life beautiful." />
          </SectionHeading>
          <p>
            Welcome to Bansi Ice Cream, where every flavour brings a reason to
            smile. Explore our collection and discover delightful frozen treats
            for every occasion.
          </p>
          <Button to="/about">Discover our story</Button>
        </section>

        <Marquee />

        <section className="bh-section">
          <div className="bh-heading">
            <SectionHeading>
              <Bounce text="One world. Many flavours." />
            </SectionHeading>
            <Button to="/products">View all products</Button>
          </div>
          <div className="bh-grid">
            {products.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 90, rotate: i % 2 ? 8 : -8 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{ y: -16, rotate: i % 2 ? -3 : 3 }}
                viewport={{ once: true }}
                transition={{ ...pop, delay: i * 0.08 }}
              >
                <Link to="/products" className="bh-card">
                  <div className="bh-card-img bh-tint">
                    <img src={p.image} alt="" />
                    <FiArrowUpRight />
                  </div>
                  <h3>{p.name}</h3>
                  <span>{p.category}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* <section className="bh-section bh-story">
          <SectionHeading>
            <Bounce text="Creating sweet memories together." />
          </SectionHeading>
          <motion.div
            className="bh-story-img bh-tint"
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2 }}
          >
            <img
              src={img("1497034825429-c343d7c6a68f", 1200)}
              alt="Ice cream flavours"
            />
          </motion.div>
          <div>
            <p>
              Every great brand has a story. Discover the people, passion and
              vision behind Bansi Ice Cream.
            </p>
            <Button to="/journey" light>
              Explore our journey
            </Button>
          </div>
        </section> */}

        <Marquee flip />

        <section className="bh-section bh-center">
          <SectionHeading>
            <Bounce text="Let’s make something sweet together." />
          </SectionHeading>
          <p>
            Interested in becoming a Bansi Ice Cream distributor or business
            partner?
          </p>
          <Button to="/business">Become our partner</Button>
        </section>
        <section>
          <BannerRows />
        </section>

        <section className="bh-section bh-contact">
          <SectionHeading>
            <Bounce text="Let’s talk ice cream." />
          </SectionHeading>
          <Link to="/contact" className="bh-round" aria-label="Contact us">
            <FiArrowRight />
          </Link>
        </section>
        <section>
          <InstagramFeed />
        </section>
      </main>
    </MotionConfig>
  );
}
