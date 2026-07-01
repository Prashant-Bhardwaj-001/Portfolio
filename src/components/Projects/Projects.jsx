import "./Projects.css";

import unimart from "../../assets/images/unimart.jpg";
import restaurant from "../../assets/images/restaurant.png";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="project-heading">
        <h4>MY PROJECTS</h4>

        <h2>Featured Projects</h2>

        <p>
          Here are some real-world applications that showcase my experience in
          Full Stack Development using the MERN Stack.
        </p>
      </div>

      {/* ================= UNIMART ================= */}

      <div className="project-card">

        <div className="project-image">
          <img src={unimart} alt="UniMart ERP" />
        </div>

        <div className="project-content">

          <span className="featured">
            ⭐ Featured Project
          </span>

          <h2>UniMart ERP</h2>

          <p>
            UniMart ERP is a complete Enterprise Resource Planning system
            developed using the MERN Stack. It helps businesses efficiently
            manage inventory, suppliers, customers, purchase orders,
            goods receipt notes (GRN), orders, analytics, and secure
            role-based authentication through an intuitive admin dashboard.
          </p>

          <div className="features">

            <span>Inventory Management</span>

            <span>Supplier Management</span>

            <span>Customer Management</span>

            <span>Purchase Orders</span>

            <span>GRN Module</span>

            <span>Analytics Dashboard</span>

            <span>JWT Authentication</span>

            <span>Role Based Access</span>

          </div>

          <div className="tech-stack">

            <span>React</span>

            <span>Node.js</span>

            <span>Express.js</span>

            <span>MongoDB</span>

            <span>JWT</span>

            <span>REST API</span>

          </div>

          <div className="buttons">

            <a
              href="https://github.com/Prashant-Bhardwaj-001/Unimart"
              target="_blank"
              rel="noreferrer"
              className="github-btn"
            >
              GitHub
            </a>

            <a
              href="#"
              className="live-btn"
            >
              Live Demo
            </a>

          </div>

        </div>

      </div>

      {/* ================= RESTAURANT ================= */}

      <div className="project-card reverse">

        <div className="project-content">

          <h2>Restaurant Management System</h2>

          <p>
            A smart Restaurant Management System designed to simplify
            restaurant operations through scanner-based table access,
            digital menu handling, real-time order management,
            billing, customer exit workflow, and seamless staff
            coordination for faster service.
          </p>

          <div className="features">

            <span>Scanner Based Tables</span>

            <span>Digital Menu</span>

            <span>Real Time Orders</span>

            <span>Billing System</span>

            <span>Customer Exit</span>

            <span>Admin Dashboard</span>

            <span>Responsive UI</span>

            <span>Secure Login</span>

          </div>

          <div className="tech-stack">

            <span>React</span>

            <span>Node.js</span>

            <span>Express.js</span>

            <span>MongoDB</span>

            <span>QR Scanner</span>

            <span>REST API</span>

          </div>

          <div className="buttons">

            <a
              href="https://github.com/Prashant-Bhardwaj-001/Restaurant-Management-System"
              target="_blank"
              rel="noreferrer"
              className="github-btn"
            >
              GitHub
            </a>

            <a
              href="#"
              className="live-btn"
            >
              Live Demo
            </a>

          </div>

        </div>

        <div className="project-image">
          <img
            src={restaurant}
            alt="Restaurant Management"
          />
        </div>

      </div>

    </section>
  );
}

export default Projects;