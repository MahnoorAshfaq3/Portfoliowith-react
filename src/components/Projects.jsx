import React from "react";
import "../App.css";

export default function Projects() {
  return (
    <div id="projects">
    <section className="projects1">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Portfolio Website</h3>
        <p>Modern personal portfolio made with React.</p>
      </div>

      <div className="project-card">
        <h3>Restaurant UI</h3>
        <p>Full responsive UI for food business.</p>
      </div>

      <div className="project-card">
        <h3>E-Commerce Product Page</h3>
        <p>Clean product page with image gallery & add-to-cart feature.</p>
      </div>

      <div className="project-card">
        <h3>Calculator App </h3>
        <p>Simple and interactive calculator made with HTML, CSS, and JavaScript.</p>
      </div>

      <div className="project-card">
        <h3>Login / Signup Form</h3>
        <p>Animated and fully validated login/signup UI.</p>
      </div>
    </section>
    </div>
  );
}
