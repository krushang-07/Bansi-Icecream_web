import InnerPage, { Reveal } from "../components/InnerPage";

export default function Journey() {
  return (
    <InnerPage
      eyebrow="Our journey"
      title={
        <>
          Every brand has a <span>beginning.</span>
        </>
      }
      description="Discover the milestones, ambitions and story that shape Bansi Ice Cream."
      image="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000"
    >
      <section className="pg-section pg-center">
        <Reveal>
          <h2>Our story is still being written.</h2>
          <p>
            From our beginnings to the future, we look forward to creating more
            memorable moments.
          </p>
        </Reveal>
      </section>
    </InnerPage>
  );
}
