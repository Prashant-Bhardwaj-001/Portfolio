import "./Education.css";

function Education() {
  return (
    <section className="education" id="education">

      <div className="education-heading">
        <h4>EDUCATION</h4>
        <h2>Education & Achievements</h2>

        <p>
          My academic journey and milestones that helped me become a
          Full Stack Developer.
        </p>
      </div>

      <div className="education-container">

        <div className="education-card">

          <h3>Bachelor of Technology (B.Tech)</h3>

          <h4>Computer Science & Engineering</h4>

          <p className="year">
            2023 - Present
          </p>

          <p>
            Learning software development, Data Structures &
            Algorithms, Database Management Systems,
            Object-Oriented Programming and Full Stack Web Development.
          </p>

        </div>

        <div className="achievement-card">

          <h3>Achievements</h3>

          <ul>

            <li>✔ Built UniMart ERP using MERN Stack</li>

            <li>✔ Developed Restaurant Management System</li>

            <li>✔ Built 3+ Academic & Personal Projects</li>

            <li>✔ Strong understanding of DSA & OOP</li>

            <li>✔ REST API Development</li>

            <li>✔ Role Based Authentication</li>

            <li>✔ MongoDB Database Design</li>

          </ul>

        </div>

      </div>

    </section>
  );
}

export default Education;