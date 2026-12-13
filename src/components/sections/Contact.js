import { Arrow } from "../Navbar";

const email = "colin@harrisonsoftwarellc.com";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="section-wrap contact__inner">
        <div>
          <h2 id="contact-title">Have a project or role in mind?</h2>
          <p>Tell me about your project or the team you’re hiring for.</p>
        </div>
        <div className="contact__actions">
          <a
            className="contact__cta"
            href={"mailto:" + email + "?subject=Software%20project%20inquiry"}
          >
            Email Colin <Arrow />
          </a>
          <a className="contact__email" href={"mailto:" + email}>{email}</a>
        </div>
      </div>
    </section>
  );
}
