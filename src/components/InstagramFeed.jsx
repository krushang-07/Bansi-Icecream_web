import { FiInstagram } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import "./InstagramFeed.css";

const PROFILE_URL = "https://www.instagram.com/bansi_icecream/";

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=600`;

// Replace with your own posts:
// { image: "/insta/post1.jpg", link: "https://www.instagram.com/p/POST_ID/" }
const posts = [
  { image: photo("1488900128323-21503983a07e") },
  { image: photo("1560008581-09826d1de69e") },
  { image: photo("1563805042-7684c019e1cb") },
  { image: photo("1501446529957-6226bd447c46") },
  { image: photo("1497034825429-c343d7c6a68f") },
  { image: photo("1488900128323-21503983a07e") },
];

export default function InstagramFeed() {
  // the list is shown twice so the loop has no gap
  const row = (copy) =>
    posts.map((post, i) => (
      <a
        key={`${copy}-${i}`}
        href={post.link || PROFILE_URL}
        target="_blank"
        rel="noreferrer"
        aria-hidden={copy === 1}
        tabIndex={copy === 1 ? -1 : 0}
      >
        <img src={post.image} alt={`Bansi Ice Cream Instagram post ${i + 1}`} />
      </a>
    ));

  return (
    <section className="ig">
      <SectionHeading>
        <h2>Connect with us</h2>
      </SectionHeading>

      <a
        className="ig-handle"
        href={PROFILE_URL}
        target="_blank"
        rel="noreferrer"
      >
        <FiInstagram /> @bansi_icecream
      </a>

      <div className="ig-window">
        <div className="ig-track">
          {row(0)}
          {row(1)}
        </div>
      </div>
    </section>
  );
}
