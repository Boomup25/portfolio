import { Arrow } from "../Navbar";

export default function About() {
  return (
    <section className="section-wrap about" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="about__portrait">
        <img
          src={process.env.PUBLIC_URL + "/portrait.jpg"}
          alt="Colin Harrison"
          width="400"
          height="400"
        />
      </div>
      <div className="about__copy">
        <h2 id="about-title">Hi, I’m Colin.</h2>
        <p>
          I’m a full-stack software engineer and independent contractor. I enjoy
          working with teams to turn everyday friction into useful applications.
        </p>
        <p>
          I’ve built tools for artist commissions, time reporting, maintenance
          tracking, and AI assistance. I like working across the whole product,
          from the interface and application logic to the data and deployment,
          so the pieces fit together.
        </p>
        <div className="about__links">
          <a href="https://github.com/Boomup25" target="_blank" rel="noopener noreferrer">
            GitHub <Arrow />
          </a>
          <a href="https://www.linkedin.com/in/colin-h-23007a279/" target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
