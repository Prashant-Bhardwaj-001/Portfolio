import "./Contact.css";
import resume from "../../assets/resume/Prashant_Bhardwaj_Resume.pdf";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <h4>GET IN TOUCH</h4>

        <h2>Let's Connect</h2>

        <p>
          Whether you're looking for a developer, have a project in mind,
          or just want to connect, feel free to reach out through any of
          the platforms below.
        </p>
      </div>

      <div className="contact-card">

        <h3>Prashant Bhardwaj</h3>

        <p className="role">
          Full Stack Developer
        </p>

        <div className="contact-details">

          <div className="contact-item">
            <span>📧</span>

            <a href="mailto:bhardwajprashant.connect@gmail.com">
              bhardwajprashant.connect@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>📱</span>

            <a href="tel:+917819900753">
              +91 7819900753
            </a>
          </div>

          <div className="contact-item">
            <span>📍</span>

            <p>Ghaziabad, Uttar Pradesh, India</p>
          </div>

          <div className="contact-item">
            <span>💻</span>

            <a
              href="https://github.com/Prashant-Bhardwaj-001"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile
            </a>
          </div>

          <div className="contact-item">
            <span>💼</span>

            <a
              href="https://www.linkedin.com/in/prashant-bhardwaj-6559952b8"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>

        </div>

        <a
          href={resume}
          download
          className="resume-download"
        >
          Download Resume
        </a>

      </div>

    </section>
  );
}

export default Contact;