import "./About.css";
import resume from "../../assets/resume/Prashant_Bhardwaj_Resume.pdf";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* Left Side */}
        <div className="developer-card">

          <h2>&lt;/&gt;</h2>

          <h3>Full Stack Developer</h3>

          <div className="tech-stack">
            <span>React</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MongoDB</span>
            <span>JavaScript</span>
            <span>Git & GitHub</span>
          </div>

          <div className="status">
            <span className="dot"></span>
            Available for Work
          </div>

        </div>

        {/* Right Side */}
        <div className="about-content">

          <h4>ABOUT ME</h4>

          <h2>Passionate Full Stack Developer</h2>

          <p>
            I'm Prashant Bhardwaj, a passionate Full Stack Developer focused on
            building responsive, scalable, and modern web applications. I enjoy
            creating clean user interfaces with React and developing powerful
            backend systems using Node.js, Express, and MongoDB.
          </p>

          <div className="about-info">

            <div className="info-card">
              <h3>Education</h3>
              <p>B.Tech (Pursuing)</p>
            </div>

            <div className="info-card">
              <h3>Projects</h3>
              <p>3+ Completed</p>
            </div>

            <div className="info-card">
              <h3>Location</h3>
              <p>Ghaziabad</p>
              <p>Uttar Pradesh, India</p>
            </div>

            <div className="info-card">
              <h3>Specialization</h3>
              <p>MERN Stack Development</p>
            </div>

          </div>

          <a
            href={resume}
            download="Prashant_Bhardwaj_Resume.pdf"
            className="about-btn"
          >
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default About;