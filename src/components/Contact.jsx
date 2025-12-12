import React from "react";
import "../App.css";

export function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>Email: ashfaqmahnoor@gmail.com</p>
      <p> www.linkedin.com/in/mahnoor-ashfaq-50951038a</p>
      <button className="btn">Send Message</button>
    </section>
  );
}
export const Footer =() =>{
    return (
        <>
        <div className="footer">
          <p>© 2025 MahnoorAshfaq. All Rights Reserved.</p>
        </div>  
        </>
    )
}