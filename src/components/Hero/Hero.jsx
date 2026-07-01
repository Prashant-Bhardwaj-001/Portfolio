import "./Hero.css";
import profile from "../../assets/images/profile.jpeg";
import resume from "../../assets/resume/Prashant_Bhardwaj_Resume.pdf";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p className="hello">Hello, I'm</p>

        <h1>
          Prashant <span>Bhardwaj</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p className="hero-text">
          I build modern, responsive and high-performance web applications
          using React, Node.js, Express and MongoDB.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">
            Hire Me
          </a>

          <a
            href={resume}
            className="btn-secondary"
            download="Prashant_Bhardwaj_Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="image-box">
          <img src={profile} alt="Prashant Bhardwaj" />
        </div>
      </div>
    </section>
  );
}

export default Hero;