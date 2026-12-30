import { Link } from "react-router-dom";
import InnerPage, { Reveal } from "../components/InnerPage";

export default function Business() {
  return (
    <InnerPage
      eyebrow="Business opportunity"
      title={
        <>
          Let’s grow <span>together.</span>
        </>
      }
      description="Interested in distributing Bansi Ice Cream or exploring a business partnership? Get in touch with our team."
      image="https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=1000"
    >
      <section className="pg-section pg-center pg-dark">
        <Reveal>
          <h2>Become a Bansi Partner</h2>
          <p>Share your business details through our contact page.</p>
          <Link to="/contact" className="pg-btn">
            Contact our team
          </Link>
        </Reveal>
      </section>
    </InnerPage>
  );
}
