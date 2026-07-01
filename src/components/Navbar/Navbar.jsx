import "./Navbar.css";
import resume from "../../assets/resume/Prashant_Bhardwaj_Resume.pdf";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Prashant Bhardwaj</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a
        href={resume}
        className="resume-btn"
        download="Prashant_Bhardwaj_Resume.pdf"
      >
        Resume
      </a>
    </nav>
  );
}

export default Navbar;