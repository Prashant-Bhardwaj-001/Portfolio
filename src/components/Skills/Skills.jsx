import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="section-title">
        <h4>MY SKILLS</h4>
        <h2>Technical Skills</h2>
        <p>
          Here are the technologies and computer science concepts I use to
          build modern, scalable, and efficient web applications.
        </p>
      </div>

      <div className="skills-container">

        <div className="skill-card">
          <h3>💻 Programming Languages</h3>

          <div className="skill-list">
            <span>Java</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>🎨 Frontend Development</h3>

          <div className="skill-list">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>React.js</span>
            <span>Responsive Design</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>⚙ Backend Development</h3>

          <div className="skill-list">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>REST APIs</span>
            <span>JWT Authentication</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>🗄 Databases</h3>

          <div className="skill-list">
            <span>MongoDB</span>
            <span>Mongoose</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>🧠 Computer Science Fundamentals</h3>

          <div className="skill-list">
            <span>Data Structures & Algorithms</span>
            <span>Object-Oriented Programming</span>
            <span>DBMS</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>🛠 Developer Tools</h3>

          <div className="skill-list">
            <span>Git</span>
            <span>GitHub</span>
            <span>Postman</span>
            <span>VS Code</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;