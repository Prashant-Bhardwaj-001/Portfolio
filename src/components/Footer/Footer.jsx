import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-left">

          <h2>Prashant.</h2>

          <p>
            Passionate Full Stack Developer building modern, scalable and
            responsive web applications using the MERN Stack.
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-contact">

          <h3>Contact</h3>

          <a href="mailto:bhardwajprashant.connect@gmail.com">
            📧 Email
          </a>

          <a href="tel:+917819900753">
            📱 Phone
          </a>

          <a
            href="https://github.com/Prashant-Bhardwaj-001"
            target="_blank"
            rel="noopener noreferrer"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/prashant-bhardwaj-6559952b8"
            target="_blank"
            rel="noopener noreferrer"
          >
            💼 LinkedIn
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Prashant Bhardwaj | All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;