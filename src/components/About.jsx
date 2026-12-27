import Reveal from "./Reveal";

function About() {
  return (
    <section className="about">
      <Reveal>
        <h2 className="about__title">
          <span className="about__small">WHO IS</span>
          JOBRO?
        </h2>
        <p className="about__text">
          My name is Joseph Bpucher; I'm a photographer and designer shooting
          portraits, products and cover art. Every session starts with a
          conversation about what you need, then I shoot it, edit it and deliver
          the finished photos. Book a session and tell me what you're making.
        </p>
      </Reveal>
    </section>
  );
}

export default About;
